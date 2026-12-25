<?php
// ЧАЙКИНО: настройки доставки СДЭК и проверка подключения
require_once(DIR_CATALOG . 'model/extension/shipping/ck_cdek_api.php');

class ControllerExtensionShippingCkDelivery extends Controller {
	private $error = array();
	private $p = 'shipping_ck_delivery_';
	private $def = array('status' => 1, 'sort_order' => 2, 'cdek_status' => 1, 'account' => '', 'secure' => '', 'from_code' => 44, 'courier' => 1,
		'tariff_pvz' => 136, 'tariff_door' => 137, 'box_l' => 20, 'box_w' => 15, 'box_h' => 10, 'box_weight' => 150, 'box_capacity' => 1000,
		'item_weight' => 500, 'add_percent' => 0, 'add_rub' => 0);

	private function val($k) {
		$v = $this->config->get($this->p . $k);
		return $v === null ? $this->def[$k] : $v;
	}

	public function index() {
		$this->load->language('extension/shipping/ck_delivery');
		$this->document->setTitle($this->language->get('heading_title'));
		$this->load->model('setting/setting');
		$token = 'user_token=' . $this->session->data['user_token'];

		if ($this->request->server['REQUEST_METHOD'] == 'POST' && $this->validate()) {
			$save = array();
			foreach ($this->def as $k => $d) {
				$v = isset($this->request->post[$this->p . $k]) ? trim((string)$this->request->post[$this->p . $k]) : (string)$this->val($k);
				if (in_array($k, array('add_percent', 'add_rub'))) {
					$v = (float)str_replace(',', '.', $v);
				} elseif (!in_array($k, array('account', 'secure'))) {
					$v = (int)$v;
				}
				$save[$this->p . $k] = $v;
			}
			// Пустое поле пароля означает «оставить прежний»
			if ($save[$this->p . 'secure'] === '') {
				$save[$this->p . 'secure'] = (string)$this->val('secure');
			}
			$this->model_setting_setting->editSetting('shipping_ck_delivery', $save);
			$this->session->data['success'] = $this->language->get('text_success');
			$this->response->redirect($this->url->link('extension/shipping/ck_delivery', $token . '&check=1', true));
		}

		$data['error_warning'] = isset($this->error['warning']) ? $this->error['warning'] : '';
		$data['success'] = isset($this->session->data['success']) ? $this->session->data['success'] : '';
		unset($this->session->data['success']);
		$data['breadcrumbs'] = array(
			array('text' => $this->language->get('text_home'), 'href' => $this->url->link('common/dashboard', $token, true)),
			array('text' => $this->language->get('text_extension'), 'href' => $this->url->link('marketplace/extension', $token . '&type=shipping', true)),
			array('text' => $this->language->get('heading_title'), 'href' => $this->url->link('extension/shipping/ck_delivery', $token, true))
		);
		$data['action'] = $this->url->link('extension/shipping/ck_delivery', $token, true);
		$data['cancel'] = $this->url->link('marketplace/extension', $token . '&type=shipping', true);
		foreach ($this->def as $k => $d) {
			$data[$k] = $this->val($k);
		}
		$data['has_secure'] = $data['secure'] !== '';
		unset($data['secure']);
		$data['check'] = ($data['has_secure'] && $data['account'] !== '') ? $this->check() : null;

		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$this->response->setOutput($this->load->view('extension/shipping/ck_delivery', $data));
	}

	// Живая проверка: ключи, цена до Санкт-Петербурга, пункты выдачи
	private function check() {
		$api = new CkCdekApi($this->registry, $this->val('account'), $this->val('secure'), 12);
		$rows = array();
		if (!$api->login()) {
			return array('ok' => false, 'rows' => array($api->error));
		}
		$from = $api->cities(array('code' => (int)$this->val('from_code')));
		if ($from === null) {
			return array('ok' => false, 'rows' => array($api->error));
		}
		$rows[] = 'Ключи приняты. Город отправки: ' . ($from ? $from[0]['name'] : 'не найден, проверьте код');
		$ok = (bool)$from;
		$pack = array(array('weight' => 500 + (int)$this->val('box_weight'), 'length' => max(1, (int)$this->val('box_l')), 'width' => max(1, (int)$this->val('box_w')), 'height' => max(1, (int)$this->val('box_h'))));
		$list = array('до пункта выдачи' => 'tariff_pvz');
		if ($this->val('courier')) {
			$list['курьером до двери'] = 'tariff_door';
		}
		foreach ($list as $name => $k) {
			$t = $api->tariff($this->val($k), $this->val('from_code'), 137, $pack);
			if ($t) {
				$rows[] = 'Санкт-Петербург, 500 г чая, ' . $name . ': ' . $t['sum'] . ' ₽, ' . $t['min'] . '–' . $t['max'] . ' раб. дн.';
			} else {
				$ok = false;
				$rows[] = 'Санкт-Петербург, ' . $name . ': нет цены. ' . $api->error;
			}
		}
		$p = $api->points(137);
		$rows[] = $p ? 'Пункты выдачи в Санкт-Петербурге: ' . count($p) : 'Пункты выдачи не загрузились. ' . $api->error;
		return array('ok' => $ok && $p, 'rows' => $rows);
	}

	protected function validate() {
		if (!$this->user->hasPermission('modify', 'extension/shipping/ck_delivery')) {
			$this->error['warning'] = $this->language->get('error_permission');
		}
		return !$this->error;
	}
}
