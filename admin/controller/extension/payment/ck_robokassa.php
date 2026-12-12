<?php
// ЧАЙКИНО: настройки оплаты через Robokassa
class ControllerExtensionPaymentCkRobokassa extends Controller {
	private $error = array();
	private $keys = array('status', 'test', 'login', 'password1', 'password2', 'test_password1', 'test_password2', 'receipt', 'sno', 'tax', 'pending_status_id', 'paid_status_id', 'geo_zone_id', 'sort_order');

	public function index() {
		$this->load->language('extension/payment/ck_robokassa');
		$this->document->setTitle($this->language->get('heading_title'));
		$this->load->model('setting/setting');
		$token = 'user_token=' . $this->session->data['user_token'];

		if ($this->request->server['REQUEST_METHOD'] == 'POST' && $this->validate()) {
			$this->model_setting_setting->editSetting('payment_ck_robokassa', $this->request->post);
			$this->session->data['success'] = $this->language->get('text_success');
			$this->response->redirect($this->url->link('marketplace/extension', $token . '&type=payment', true));
		}

		$data['error_warning'] = isset($this->error['warning']) ? $this->error['warning'] : '';
		$data['breadcrumbs'] = array(
			array('text' => $this->language->get('text_home'), 'href' => $this->url->link('common/dashboard', $token, true)),
			array('text' => $this->language->get('text_extension'), 'href' => $this->url->link('marketplace/extension', $token . '&type=payment', true)),
			array('text' => $this->language->get('heading_title'), 'href' => $this->url->link('extension/payment/ck_robokassa', $token, true))
		);
		$data['action'] = $this->url->link('extension/payment/ck_robokassa', $token, true);
		$data['cancel'] = $this->url->link('marketplace/extension', $token . '&type=payment', true);

		foreach ($this->keys as $k) {
			$key = 'payment_ck_robokassa_' . $k;
			$data[$key] = isset($this->request->post[$key]) ? $this->request->post[$key] : $this->config->get($key);
		}

		$this->load->model('localisation/order_status');
		$data['order_statuses'] = $this->model_localisation_order_status->getOrderStatuses();
		$this->load->model('localisation/geo_zone');
		$data['geo_zones'] = $this->model_localisation_geo_zone->getGeoZones();

		$site = rtrim(HTTPS_CATALOG, '/') . '/';
		$data['url_result']  = $site . 'index.php?route=extension/payment/ck_robokassa/result';
		$data['url_success'] = $site . 'index.php?route=checkout/success';
		$data['url_fail']    = $site . 'index.php?route=checkout/failure';

		$data['header'] = $this->load->controller('common/header');
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['footer'] = $this->load->controller('common/footer');
		$this->response->setOutput($this->load->view('extension/payment/ck_robokassa', $data));
	}

	protected function validate() {
		if (!$this->user->hasPermission('modify', 'extension/payment/ck_robokassa')) {
			$this->error['warning'] = $this->language->get('error_permission');
		}
		return !$this->error;
	}
}
