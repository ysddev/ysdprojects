<?php
// ЧАЙКИНО: настройки оплаты через ЮKassa
class ControllerExtensionPaymentCkYookassa extends Controller {
	private $error = array();
	private $keys = array('status', 'shop_id', 'secret_key', 'receipt', 'tax_system', 'vat_code', 'pending_status_id', 'paid_status_id', 'canceled_status_id', 'geo_zone_id', 'sort_order');

	public function index() {
		$this->load->language('extension/payment/ck_yookassa');
		$this->document->setTitle($this->language->get('heading_title'));
		$this->load->model('setting/setting');
		$token = 'user_token=' . $this->session->data['user_token'];

		if ($this->request->server['REQUEST_METHOD'] == 'POST' && $this->validate()) {
			$this->model_setting_setting->editSetting('payment_ck_yookassa', $this->request->post);
			$this->session->data['success'] = $this->language->get('text_success');
			$this->response->redirect($this->url->link('marketplace/extension', $token . '&type=payment', true));
		}

		$data['error_warning'] = isset($this->error['warning']) ? $this->error['warning'] : '';
		$data['breadcrumbs'] = array(
			array('text' => $this->language->get('text_home'), 'href' => $this->url->link('common/dashboard', $token, true)),
			array('text' => $this->language->get('text_extension'), 'href' => $this->url->link('marketplace/extension', $token . '&type=payment', true)),
			array('text' => $this->language->get('heading_title'), 'href' => $this->url->link('extension/payment/ck_yookassa', $token, true))
		);
		$data['action'] = $this->url->link('extension/payment/ck_yookassa', $token, true);
		$data['cancel'] = $this->url->link('marketplace/extension', $token . '&type=payment', true);

		foreach ($this->keys as $k) {
			$key = 'payment_ck_yookassa_' . $k;
			$data[$key] = isset($this->request->post[$key]) ? $this->request->post[$key] : $this->config->get($key);
		}

		$this->load->model('localisation/order_status');
		$data['order_statuses'] = $this->model_localisation_order_status->getOrderStatuses();
		$this->load->model('localisation/geo_zone');
		$data['geo_zones'] = $this->model_localisation_geo_zone->getGeoZones();

		$site = rtrim(HTTPS_CATALOG, '/') . '/';
		$data['url_callback'] = $site . 'index.php?route=extension/payment/ck_yookassa/callback';

		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$this->response->setOutput($this->load->view('extension/payment/ck_yookassa', $data));
	}

	public function install() {
		$this->db->query("CREATE TABLE IF NOT EXISTS `" . DB_PREFIX . "ck_yookassa` (`payment_id` VARCHAR(64) NOT NULL, `order_id` INT(11) NOT NULL, `status` VARCHAR(32) NOT NULL DEFAULT '', `amount` DECIMAL(15,2) NOT NULL DEFAULT '0.00', `date_added` DATETIME NOT NULL, PRIMARY KEY (`payment_id`), KEY `order_id` (`order_id`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
	}

	protected function validate() {
		if (!$this->user->hasPermission('modify', 'extension/payment/ck_yookassa')) {
			$this->error['warning'] = $this->language->get('error_permission');
		}
		return !$this->error;
	}
}
