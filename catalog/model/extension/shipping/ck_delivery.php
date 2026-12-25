<?php
// ЧАЙКИНО: доставка СДЭК (точная цена, срок, пункт выдачи) и Почтой России.
// Если ключей нет или СДЭК не отвечает, покупатель всё равно оформит заказ: доставка «по тарифу службы при получении».
require_once(DIR_APPLICATION . 'model/extension/shipping/ck_cdek_api.php');

class ModelExtensionShippingCkDelivery extends Model {
	private $api;

	public function opt($k, $def = '') {
		$v = $this->config->get('shipping_ck_delivery_' . $k);
		return ($v === null || $v === '') ? $def : $v;
	}

	public function api() {
		if (!$this->api) {
			$this->api = new CkCdekApi($this->registry, $this->opt('account'), $this->opt('secure'));
		}
		return $this->api;
	}

	public function live() {
		return $this->opt('cdek_status', 1) && $this->api()->ready();
	}

	// Коробки с весом в граммах. Вес чая берётся из фасовки; у товаров без веса — «вес по умолчанию».
	public function packages() {
		$gram = 0;
		$kg = $this->kgClass();
		foreach ($this->cart->getProducts() as $p) {
			if (!$p['shipping']) {
				continue;
			}
			$w = $kg ? $this->weight->convert($p['weight'], $p['weight_class_id'], $kg) * 1000 : 0;
			$gram += $w > 0 ? $w : (int)$this->opt('item_weight', 500) * $p['quantity'];
		}
		$cap = max(100, (int)$this->opt('box_capacity', 1000));
		$n = max(1, min(20, (int)ceil($gram / $cap)));
		$one = (int)ceil(max(1, $gram / $n)) + max(0, (int)$this->opt('box_weight', 150));
		return array_fill(0, $n, array(
			'weight' => $one,
			'length' => max(1, (int)$this->opt('box_l', 20)),
			'width'  => max(1, (int)$this->opt('box_w', 15)),
			'height' => max(1, (int)$this->opt('box_h', 10))
		));
	}

	private function kgClass() {
		$q = $this->db->query("SELECT wc.weight_class_id FROM " . DB_PREFIX . "weight_class wc LEFT JOIN " . DB_PREFIX . "weight_class_description wd ON (wc.weight_class_id = wd.weight_class_id) WHERE LOWER(wd.unit) IN ('kg', 'кг') LIMIT 1");
		return $q->num_rows ? (int)$q->row['weight_class_id'] : 0;
	}

	private function norm($s) {
		$s = mb_strtolower(trim(preg_replace('/\s+/u', ' ', (string)$s)));
		$s = preg_replace('/^(г\.?|гор\.?|город|пос\.?|посёлок|поселок|пгт\.?|с\.?|село|дер\.?|деревня|д\.?)\s+/u', '', $s);
		return trim(str_replace('ё', 'е', $s), " .,");
	}

	private function key($a) {
		return md5($this->norm(isset($a['city']) ? $a['city'] : '') . '|' . trim(isset($a['postcode']) ? $a['postcode'] : '') . '|' . (isset($a['zone_id']) ? $a['zone_id'] : ''));
	}

	// Город по адресу покупателя. null — СДЭК не ответил, array() — город не найден.
	public function resolve($a) {
		$name = $this->norm(explode(',', isset($a['city']) ? $a['city'] : '')[0]);
		$cc = !empty($a['iso_code_2']) ? $a['iso_code_2'] : 'RU';
		$post = preg_replace('/\D+/', '', isset($a['postcode']) ? $a['postcode'] : '');
		if (mb_strlen($name) < 2) {
			return array();
		}
		if ($post !== '' && ($cc != 'RU' || strlen($post) == 6)) {
			$r = $this->api()->cities(array('country_codes' => $cc, 'postal_code' => $post));
			foreach ($r ?: array() as $c) {
				if ($this->norm($c['city']) == $name) {
					return $c;
				}
			}
		}
		$r = $this->api()->cities(array('country_codes' => $cc, 'city' => mb_convert_case($name, MB_CASE_TITLE)));
		$same = array();
		foreach ($r ?: array() as $c) {
			if ($this->norm($c['city']) == $name) {
				$same[] = $c;
			}
		}
		if (!$same) {
			$s = $this->api()->suggest($name, $cc);
			if ($r === null && $s === null) {
				return null;
			}
			foreach ($s ?: array() as $c) {
				if ($this->norm($c['city']) == $name) {
					$same[] = $c;
				}
			}
		}
		if (!$same) {
			return array();
		}
		if (count($same) > 1 && !empty($a['zone'])) {
			// Регионы в магазине записаны латиницей: сверяем начало названия
			$z = $this->lat($a['zone']);
			foreach ($same as $c) {
				$reg = $this->lat(preg_replace('/^(Республика|г\.?)\s+/u', '', $c['region']));
				if ($reg !== '' && $z !== '' && substr($reg, 0, 4) == substr($z, 0, 4)) {
					return $c;
				}
			}
		}
		return $same[0];
	}

	private function lat($s) {
		$s = strtr(mb_strtolower((string)$s), array('а'=>'a','б'=>'b','в'=>'v','г'=>'g','д'=>'d','е'=>'e','ё'=>'e','ж'=>'zh','з'=>'z','и'=>'i','й'=>'y','к'=>'k','л'=>'l','м'=>'m','н'=>'n','о'=>'o','п'=>'p','р'=>'r','с'=>'s','т'=>'t','у'=>'u','ф'=>'f','х'=>'kh','ц'=>'ts','ч'=>'ch','ш'=>'sh','щ'=>'shch','ъ'=>'','ы'=>'y','ь'=>'','э'=>'e','ю'=>'yu','я'=>'ya'));
		return preg_replace('/[^a-z]+/', '', $s);
	}

	// Выбор покупателя (город и пункт) живёт в сессии и сбрасывается при смене адреса
	public function state($a) {
		$k = $this->key($a);
		if (!isset($this->session->data['ck_cdek']['key']) || $this->session->data['ck_cdek']['key'] != $k) {
			$this->session->data['ck_cdek'] = array('key' => $k, 'city' => null, 'point' => null);
		}
		return $this->session->data['ck_cdek'];
	}

	public function money($sum) {
		$sum = $sum * (1 + (float)$this->opt('add_percent', 0) / 100) + (float)$this->opt('add_rub', 0);
		return max(0, (int)ceil(round($sum, 2)));
	}

	private function days($t) {
		if (!$t['max']) {
			return '';
		}
		$n = $t['max'];
		$w = ($n % 10 == 1 && $n % 100 != 11) ? 'рабочий день' : (($n % 10 >= 2 && $n % 10 <= 4 && ($n % 100 < 12 || $n % 100 > 14)) ? 'рабочих дня' : 'рабочих дней');
		return 'в пути ' . ($t['min'] && $t['min'] != $t['max'] ? $t['min'] . '–' : '') . $t['max'] . ' ' . $w;
	}

	private function price($t) {
		$rub = $this->money($t['sum']);
		$cost = $this->currency->convert($rub, 'RUB', $this->config->get('config_currency'));
		$d = $this->days($t);
		return array($cost, $this->currency->format($cost, $this->session->data['currency']) . ($d ? ', ' . $d : ''));
	}

	public function pointTitle($point) {
		return 'СДЭК, пункт выдачи ' . $point['code'] . ', ' . $point['city'] . ', ' . $point['address'];
	}

	public function getQuote($address) {
		$this->load->language('extension/shipping/ck_delivery');

		$quote = array();
		$plain = function ($c) {
			return array(
				'code'         => 'ck_delivery.' . $c,
				'title'        => $this->language->get('text_' . $c),
				'cost'         => 0.00,
				'tax_class_id' => 0,
				'text'         => $this->language->get('text_cost')
			);
		};

		$cdek = $this->live() ? $this->cdek($address) : null;
		if ($cdek === null) {
			$quote['cdek'] = $plain('cdek');
		} else {
			$quote += $cdek;
		}
		$quote['post'] = $plain('post');

		return array(
			'code'       => 'ck_delivery',
			'title'      => $this->language->get('text_title'),
			'quote'      => $quote,
			'sort_order' => (int)$this->config->get('shipping_ck_delivery_sort_order'),
			'error'      => false
		);
	}

	// Варианты СДЭК с живой ценой. null — считать не получилось, показываем «по тарифу службы».
	private function cdek($address) {
		$st = $this->state($address);
		$home = $this->resolve($address);
		if ($home === null) {
			return null;
		}
		$city = $st['city'] ?: $home;
		$out = array();
		$base = array('code' => 'ck_delivery.cdek', 'title' => $this->language->get('text_cdek_live'), 'cost' => 0.00, 'tax_class_id' => 0,
			'text' => $this->language->get('text_pick_city'), 'ck_pick' => 1, 'ck_city' => null, 'ck_point' => null);

		if (!$city) {
			return array('cdek' => $base);
		}

		$from = (int)$this->opt('from_code', 44);
		$pack = $this->packages();
		$t = $this->api()->tariff($this->opt('tariff_pvz', 136), $from, $city['code'], $pack);
		if ($t === null) {
			return null;
		}
		$base['ck_city'] = $city;
		$base['title'] .= ', ' . $city['name'];
		if ($t) {
			list($base['cost'], $base['text']) = $this->price($t);
			$base['ck_ok'] = 1;
			if ($st['point'] && $st['point']['city_code'] == $city['code']) {
				$base['ck_point'] = $st['point'];
				$base['title'] = $this->pointTitle($st['point']);
			}
		} else {
			$base['text'] = $this->language->get('text_no_city');
		}
		$out['cdek'] = $base;

		if ($this->opt('courier', 1)) {
			// Курьер едет по адресу заказа. Город из окна выбора берём, только если это уточнение того же города.
			$to = $home;
			if ($st['city'] && (!$home || $this->norm($st['city']['city']) == $this->norm($home['city']))) {
				$to = $st['city'];
			}
			$c = $to ? $this->api()->tariff($this->opt('tariff_door', 137), $from, $to['code'], $pack) : false;
			if ($c) {
				list($cost, $text) = $this->price($c);
				$out['courier'] = array('code' => 'ck_delivery.courier', 'title' => sprintf($this->language->get('text_courier'), $to['name']),
					'cost' => $cost, 'tax_class_id' => 0, 'text' => $text);
			}
		}
		return $out;
	}
}
