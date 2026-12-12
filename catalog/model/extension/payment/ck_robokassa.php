<?php
// ЧАЙКИНО: онлайн-оплата через Robokassa (карта, СБП) с чеком по 54-ФЗ.
class ModelExtensionPaymentCkRobokassa extends Model {
	const URL = 'https://auth.robokassa.ru/Merchant/Index.aspx';

	public function isTest() {
		return (bool)$this->config->get('payment_ck_robokassa_test');
	}

	public function password($n) {
		return (string)$this->config->get('payment_ck_robokassa_' . ($this->isTest() ? 'test_' : '') . 'password' . $n);
	}

	public function ready() {
		return $this->config->get('payment_ck_robokassa_login') !== '' && $this->config->get('payment_ck_robokassa_login') !== null
			&& $this->password(1) !== '' && $this->password(2) !== '';
	}

	public function getMethod($address, $total) {
		$this->load->language('extension/payment/ck_robokassa');

		if (!$this->config->get('payment_ck_robokassa_status') || !$this->ready()) {
			return array();
		}

		if ($this->config->get('payment_ck_robokassa_geo_zone_id')) {
			$query = $this->db->query("SELECT * FROM " . DB_PREFIX . "zone_to_geo_zone WHERE geo_zone_id = '" . (int)$this->config->get('payment_ck_robokassa_geo_zone_id') . "' AND country_id = '" . (int)$address['country_id'] . "' AND (zone_id = '" . (int)$address['zone_id'] . "' OR zone_id = '0')");
			if (!$query->num_rows) {
				return array();
			}
		}

		return array(
			'code'       => 'ck_robokassa',
			'title'      => $this->language->get('text_title'),
			'terms'      => '',
			'sort_order' => $this->config->get('payment_ck_robokassa_sort_order')
		);
	}

	public function rub($value, $order) {
		return round($this->currency->format($value, 'RUB', '', false), 2);
	}

	// Состав чека: товары с фасовкой и доставка, если она платная
	public function receipt($order, $sum) {
		$this->load->model('checkout/order');
		$items = array();
		foreach ($this->model_checkout_order->getOrderProducts($order['order_id']) as $p) {
			$name = $p['name'];
			$opts = array();
			foreach ($this->model_checkout_order->getOrderOptions($order['order_id'], $p['order_product_id']) as $o) {
				$opts[] = $o['value'];
			}
			if ($opts) {
				$name .= ', ' . implode(', ', $opts);
			}
			$items[] = array(
				'name'           => mb_substr($name, 0, 128),
				'quantity'       => (float)$p['quantity'],
				'sum'            => $this->rub($p['total'] + $p['tax'] * $p['quantity'], $order),
				'payment_method' => 'full_payment',
				'payment_object' => 'commodity',
				'tax'            => $this->config->get('payment_ck_robokassa_tax') ?: 'none'
			);
		}
		foreach ($this->model_checkout_order->getOrderTotals($order['order_id']) as $t) {
			if ($t['code'] == 'shipping' && $t['value'] > 0) {
				$items[] = array('name' => mb_substr($t['title'], 0, 128), 'quantity' => 1, 'sum' => $this->rub($t['value'], $order),
					'payment_method' => 'full_payment', 'payment_object' => 'service', 'tax' => $this->config->get('payment_ck_robokassa_tax') ?: 'none');
			}
		}
		if (!$items) {
			return null;
		}
		// Сумма чека должна совпасть с суммой платежа до копейки
		$diff = round($sum - array_sum(array_column($items, 'sum')), 2);
		if ($diff != 0) {
			$last = count($items) - 1;
			$items[$last]['sum'] = round($items[$last]['sum'] + $diff, 2);
			if ($items[$last]['sum'] <= 0) {
				return null;
			}
		}
		$r = array('items' => $items);
		if ($this->config->get('payment_ck_robokassa_sno')) {
			$r['sno'] = $this->config->get('payment_ck_robokassa_sno');
		}
		return $r;
	}

	// Поля формы, которая отправляет покупателя на оплату
	public function fields($order) {
		$login = $this->config->get('payment_ck_robokassa_login');
		$sum = $this->rub($order['total'], $order);
		$out = number_format($sum, 2, '.', '');
		$inv = (int)$order['order_id'];
		$f = array(
			'MerchantLogin' => $login,
			'OutSum'        => $out,
			'InvId'         => $inv,
			'Description'   => 'Заказ №' . $inv . ' в магазине ЧАЙКИНО',
			'Culture'       => 'ru',
			'Encoding'      => 'utf-8'
		);
		$receipt = $this->config->get('payment_ck_robokassa_receipt') ? $this->receipt($order, $sum) : null;
		if ($receipt) {
			$f['Receipt'] = urlencode(json_encode($receipt, JSON_UNESCAPED_UNICODE));
			$f['SignatureValue'] = md5($login . ':' . $out . ':' . $inv . ':' . $f['Receipt'] . ':' . $this->password(1));
		} else {
			$f['SignatureValue'] = md5($login . ':' . $out . ':' . $inv . ':' . $this->password(1));
		}
		if (!empty($order['email'])) {
			$f['Email'] = $order['email'];
		}
		if ($this->isTest()) {
			$f['IsTest'] = 1;
		}
		return $f;
	}

	public function checkResult($post) {
		if (!isset($post['OutSum'], $post['InvId'], $post['SignatureValue'])) {
			return false;
		}
		$shp = array();
		foreach ($post as $k => $v) {
			if (stripos($k, 'Shp_') === 0) {
				$shp[$k] = $k . '=' . $v;
			}
		}
		ksort($shp);
		$base = $post['OutSum'] . ':' . $post['InvId'] . ':' . $this->password(2) . ($shp ? ':' . implode(':', $shp) : '');
		return hash_equals(strtolower(md5($base)), strtolower((string)$post['SignatureValue']));
	}
}
