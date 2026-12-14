<?php
class ControllerExtensionPaymentCkYookassa extends Controller {
	// Кнопка «Оплатить» на последнем шаге оформления
	public function index() {
		$this->load->language('extension/payment/ck_yookassa');
		$data['button_confirm'] = $this->language->get('button_confirm');
		$data['text_redirect'] = $this->language->get('text_redirect');
		return $this->load->view('extension/payment/ck_yookassa', $data);
	}

	// Фиксирует заказ со статусом «ожидает оплаты», создаёт платёж и отдаёт ссылку на оплату
	public function confirm() {
		$json = array();
		if (isset($this->session->data['payment_method']['code']) && $this->session->data['payment_method']['code'] == 'ck_yookassa' && !empty($this->session->data['order_id'])) {
			$this->load->model('checkout/order');
			$this->load->model('extension/payment/ck_yookassa');
			$order = $this->model_checkout_order->getOrder($this->session->data['order_id']);
			if ($order && $this->model_extension_payment_ck_yookassa->ready()) {
				if (!$order['order_status_id']) {
					$this->model_checkout_order->addOrderHistory($order['order_id'], (int)$this->config->get('payment_ck_yookassa_pending_status_id') ?: 1, 'Ожидает оплаты через ЮKassa');
				}
				$url = $this->model_extension_payment_ck_yookassa->create($order);
				if ($url) {
					$json['redirect'] = $url;
				}
			}
		}
		if (!$json) {
			$json['error'] = 'Не получилось перейти к оплате. Обновите страницу и попробуйте ещё раз или напишите нам.';
		}
		$this->response->addHeader('Content-Type: application/json');
		$this->response->setOutput(json_encode($json));
	}

	// Покупатель вернулся со страницы оплаты
	public function back() {
		$this->load->model('extension/payment/ck_yookassa');
		$order_id = isset($this->request->get['order_id']) ? (int)$this->request->get['order_id'] : 0;
		$pid = $order_id ? $this->model_extension_payment_ck_yookassa->lastPayment($order_id) : '';
		$pay = $pid ? $this->model_extension_payment_ck_yookassa->sync($pid) : null;
		if ($pay && $pay['status'] == 'canceled') {
			$this->response->redirect($this->url->link('checkout/failure', '', true));
		} else {
			// оплачен или ещё проводится: итог придёт HTTP-уведомлением
			$this->response->redirect($this->url->link('checkout/success', '', true));
		}
	}

	// HTTP-уведомление от ЮKassa. Данным из запроса не верим: статус берём из API.
	public function callback() {
		$in = json_decode(file_get_contents('php://input'), true);
		$id = isset($in['object']['id']) ? (string)$in['object']['id'] : '';
		if ($id !== '' && preg_match('/^[\w-]{1,64}$/', $id)) {
			$this->load->model('extension/payment/ck_yookassa');
			if ($this->model_extension_payment_ck_yookassa->ready()) {
				$this->model_extension_payment_ck_yookassa->sync($id);
			}
		}
		$this->response->setOutput('OK');
	}
}
