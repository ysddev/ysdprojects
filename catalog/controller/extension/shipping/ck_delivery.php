<?php
// ЧАЙКИНО: выбор города и пункта выдачи СДЭК на шаге «Способ доставки»
class ControllerExtensionShippingCkDelivery extends Controller {
	private function out($json) {
		$this->response->addHeader('Content-Type: application/json');
		$this->response->setOutput(json_encode($json, JSON_UNESCAPED_UNICODE));
	}

	private function start() {
		$this->load->model('extension/shipping/ck_delivery');
		$m = $this->model_extension_shipping_ck_delivery;
		if (empty($this->session->data['shipping_address']) || !$this->cart->hasProducts() || !$m->live()) {
			$this->out(array('error' => 'Обновите страницу и оформите заказ ещё раз.'));
			return null;
		}
		return $m;
	}

	// Пересчитать варианты доставки в сессии и вернуть то, что изменилось на экране
	private function refresh($m) {
		$q = $m->getQuote($this->session->data['shipping_address']);
		if (isset($this->session->data['shipping_methods'])) {
			$this->session->data['shipping_methods']['ck_delivery'] = array('title' => $q['title'], 'quote' => $q['quote'], 'sort_order' => $q['sort_order'], 'error' => $q['error']);
		}
		unset($this->session->data['shipping_method']);
		$list = array();
		foreach ($q['quote'] as $x) {
			$list[$x['code']] = array('title' => $x['title'], 'text' => $x['text']);
		}
		return array($q['quote'], $list);
	}

	private function reply($m, $points = true) {
		list($quote, $list) = $this->refresh($m);
		$c = isset($quote['cdek']['ck_pick']) ? $quote['cdek'] : null;
		if (!$c) {
			return $this->out(array('error' => 'СДЭК сейчас не отвечает. Попробуйте ещё раз через минуту или выберите другой способ доставки.', 'quotes' => $list));
		}
		$json = array('quotes' => $list, 'city' => $c['ck_city'], 'ok' => !empty($c['ck_ok']), 'text' => $c['text'], 'point' => $c['ck_point']);
		if ($points) {
			$pack = $m->packages();
			$kg = array_sum(array_column($pack, 'weight')) / 1000;
			$all = $c['ck_city'] && !empty($c['ck_ok']) ? $m->api()->points($c['ck_city']['code']) : array();
			if ($all === null) {
				return $this->out(array('error' => 'Не получилось загрузить пункты выдачи. Попробуйте ещё раз.', 'quotes' => $list));
			}
			$json['points'] = array_values(array_filter($all, function ($p) use ($kg) { return !$p['w'] || $p['w'] >= $kg; }));
		}
		$this->out($json);
	}

	public function points() {
		if ($m = $this->start()) {
			$this->reply($m);
		}
	}

	public function suggest() {
		if (!($m = $this->start())) {
			return;
		}
		$q = isset($this->request->get['q']) ? trim(html_entity_decode($this->request->get['q'], ENT_QUOTES, 'UTF-8')) : '';
		$a = $this->session->data['shipping_address'];
		$r = mb_strlen($q) > 1 && mb_strlen($q) < 60 ? $m->api()->suggest($q, !empty($a['iso_code_2']) ? $a['iso_code_2'] : 'RU') : array();
		$this->out(array('cities' => $r ?: array(), 'error' => $r === null ? 'СДЭК не ответил, попробуйте ещё раз' : ''));
	}

	public function city() {
		if (!($m = $this->start())) {
			return;
		}
		$code = isset($this->request->post['code']) ? (int)$this->request->post['code'] : 0;
		$r = $code ? $m->api()->cities(array('code' => $code)) : null;
		if (!$r) {
			return $this->out(array('error' => 'Не получилось выбрать город. Попробуйте ещё раз.'));
		}
		$m->state($this->session->data['shipping_address']);
		$this->session->data['ck_cdek']['city'] = $r[0];
		$this->session->data['ck_cdek']['point'] = null;
		$this->reply($m);
	}

	public function select() {
		if (!($m = $this->start())) {
			return;
		}
		$code = isset($this->request->post['code']) ? (string)$this->request->post['code'] : '';
		$a = $this->session->data['shipping_address'];
		$st = $m->state($a);
		$city = $st['city'] ?: $m->resolve($a);
		foreach (($city ? $m->api()->points($city['code']) : array()) ?: array() as $p) {
			if ($p['c'] === $code) {
				$this->session->data['ck_cdek']['city'] = $city;
				$this->session->data['ck_cdek']['point'] = array('code' => $p['c'], 'address' => $p['a'], 'time' => $p['t'], 'city' => $city['city'], 'city_code' => $city['code'], 'name' => $city['name']);
				return $this->reply($m, false);
			}
		}
		$this->out(array('error' => 'Этот пункт сейчас недоступен, выберите другой.'));
	}
}
