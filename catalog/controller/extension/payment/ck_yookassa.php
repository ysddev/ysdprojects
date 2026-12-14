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
		$g = $this->request->get;
		$order_id = isset($g['order_id']) ? (int)$g['order_id'] : (isset($g['amp;order_id']) ? (int)$g['amp;order_id'] : 0);
		if (!$order_id && !empty($this->session->data['order_id'])) {
			$order_id = (int)$this->session->data['order_id'];
		}
		$pid = $order_id ? $this->model_extension_payment_ck_yookassa->lastPayment($order_id) : '';
		$pay = null;
		// СБП и банки иногда подтверждают оплату через пару секунд после возврата
		for ($i = 0; $pid && $i < 3; $i++) {
			$pay = $this->model_extension_payment_ck_yookassa->sync($pid);
			if (!$pay || $pay['status'] != 'pending') {
				break;
			}
			sleep(2);
		}
		if ($pay && $pay['status'] == 'succeeded') {
			$this->response->redirect($this->url->link('checkout/success', '', true));
			return;
		}
		$this->session->data['ck_yk_repay'] = $order_id;
		$this->unpaid($order_id, $pay && $pay['status'] == 'canceled');
	}

	// Страница «оплата не завершена» с кнопкой повторной оплаты
	private function unpaid($order_id, $canceled) {
		$this->document->setTitle('Оплата не завершена');
		$data['breadcrumbs'] = array(
			array('text' => 'Главная', 'href' => $this->url->link('common/home')),
			array('text' => 'Оплата заказа', 'href' => $this->url->link('extension/payment/ck_yookassa/back', 'order_id=' . $order_id, true))
		);
		$data['heading_title'] = 'Оплата не завершена';
		$repay = $this->url->link('extension/payment/ck_yookassa/repay', 'order_id=' . $order_id, true);
		$data['text_message'] = '<p>Заказ №' . $order_id . ' сохранён, но ' . ($canceled ? 'оплата не прошла.' : 'оплату мы пока не получили.') . '</p>'
			. '<p><a class="btn btn-primary" href="' . $repay . '">Оплатить заказ</a></p>'
			. '<p>Если вы уже оплатили, ничего делать не нужно: как только платёж придёт, статус заказа обновится, а на почту придёт кассовый чек.</p>'
			. '<p>Есть вопросы? <a href="' . $this->url->link('information/contact') . '">Напишите нам</a>.</p>';
		$data['continue'] = $this->url->link('common/home');
		$data['button_continue'] = 'На главную';
		$data['column_left'] = $this->load->controller('common/column_left');
		$data['column_right'] = $this->load->controller('common/column_right');
		$data['content_top'] = $this->load->controller('common/content_top');
		$data['content_bottom'] = $this->load->controller('common/content_bottom');
		$data['footer'] = $this->load->controller('common/footer');
		$data['header'] = $this->load->controller('common/header');
		$this->response->setOutput($this->load->view('common/success', $data));
	}

	// Повторная оплата того же заказа (только из той же сессии)
	public function repay() {
		$order_id = isset($this->request->get['order_id']) ? (int)$this->request->get['order_id'] : 0;
		if (!$order_id || empty($this->session->data['ck_yk_repay']) || (int)$this->session->data['ck_yk_repay'] != $order_id) {
			$this->response->redirect($this->url->link('common/home'));
			return;
		}
		$this->load->model('checkout/order');
		$this->load->model('extension/payment/ck_yookassa');
		$order = $this->model_checkout_order->getOrder($order_id);
		if ($order && (int)$order['order_status_id'] == ((int)$this->config->get('payment_ck_yookassa_paid_status_id') ?: 2)) {
			$this->response->redirect($this->url->link('checkout/success', '', true));
			return;
		}
		$url = ($order && $order['payment_code'] == 'ck_yookassa' && $this->model_extension_payment_ck_yookassa->ready()) ? $this->model_extension_payment_ck_yookassa->create($order) : null;
		if ($url) {
			$this->response->redirect($url);
		} else {
			$this->unpaid($order_id, true);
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
