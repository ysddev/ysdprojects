<?php
class ControllerExtensionPaymentCkRobokassa extends Controller {
	// Кнопка «Оплатить» на последнем шаге оформления
	public function index() {
		$this->load->language('extension/payment/ck_robokassa');
		$data['button_confirm'] = $this->language->get('button_confirm');
		$data['text_redirect'] = $this->language->get('text_redirect');
		$data['test'] = (bool)$this->config->get('payment_ck_robokassa_test');
		return $this->load->view('extension/payment/ck_robokassa', $data);
	}

	// Фиксирует заказ со статусом «ожидает оплаты» и отдаёт поля формы Robokassa
	public function confirm() {
		$json = array();
		if (isset($this->session->data['payment_method']['code']) && $this->session->data['payment_method']['code'] == 'ck_robokassa' && !empty($this->session->data['order_id'])) {
			$this->load->model('checkout/order');
			$this->load->model('extension/payment/ck_robokassa');
			$order = $this->model_checkout_order->getOrder($this->session->data['order_id']);
			if ($order && $this->model_extension_payment_ck_robokassa->ready()) {
				if (!$order['order_status_id']) {
					$this->model_checkout_order->addOrderHistory($order['order_id'], (int)$this->config->get('payment_ck_robokassa_pending_status_id') ?: 1, 'Ожидает оплаты через Robokassa');
				}
				$json['action'] = ModelExtensionPaymentCkRobokassa::URL;
				$json['fields'] = $this->model_extension_payment_ck_robokassa->fields($order);
			}
		}
		if (!$json) {
			$json['error'] = 'Не получилось перейти к оплате. Обновите страницу и попробуйте ещё раз.';
		}
		$this->response->addHeader('Content-Type: application/json');
		$this->response->setOutput(json_encode($json));
	}

	// Result URL: Robokassa сообщает об успешной оплате
	public function result() {
		$this->load->model('extension/payment/ck_robokassa');
		$this->load->model('checkout/order');
		$post = $this->request->post ?: $this->request->get;
		if (!$this->model_extension_payment_ck_robokassa->checkResult($post)) {
			$this->log->write('Robokassa: неверная подпись для InvId ' . (isset($post['InvId']) ? (int)$post['InvId'] : 0));
			$this->response->setOutput('bad sign');
			return;
		}
		$inv = (int)$post['InvId'];
		$order = $this->model_checkout_order->getOrder($inv);
		if (!$order) {
			$this->response->setOutput('bad order');
			return;
		}
		$expected = $this->model_extension_payment_ck_robokassa->rub($order['total'], $order);
		if (abs($expected - (float)$post['OutSum']) > 0.01) {
			$this->log->write('Robokassa: сумма ' . $post['OutSum'] . ' не совпадает с заказом ' . $inv . ' (' . $expected . ')');
			$this->response->setOutput('bad sum');
			return;
		}
		$paid = (int)$this->config->get('payment_ck_robokassa_paid_status_id') ?: 2;
		if ((int)$order['order_status_id'] != $paid) {
			$this->model_checkout_order->addOrderHistory($inv, $paid, 'Оплачено через Robokassa: ' . $post['OutSum'] . ' ₽', true);
		}
		$this->response->setOutput('OK' . $inv);
	}
}
