<?php
// ЧАЙКИНО: онлайн-оплата через ЮKassa (карта, СБП, SberPay и др.) по API v3.
class ModelExtensionPaymentCkYookassa extends Model {
	const API = 'https://api.yookassa.ru/v3/';

	public function ready() {
		return trim((string)$this->config->get('payment_ck_yookassa_shop_id')) !== ''
			&& trim((string)$this->config->get('payment_ck_yookassa_secret_key')) !== '';
	}

	public function getMethod($address, $total) {
		$this->load->language('extension/payment/ck_yookassa');

		if (!$this->config->get('payment_ck_yookassa_status') || !$this->ready()) {
			return array();
		}

		if ($this->config->get('payment_ck_yookassa_geo_zone_id')) {
			$query = $this->db->query("SELECT * FROM " . DB_PREFIX . "zone_to_geo_zone WHERE geo_zone_id = '" . (int)$this->config->get('payment_ck_yookassa_geo_zone_id') . "' AND country_id = '" . (int)$address['country_id'] . "' AND (zone_id = '" . (int)$address['zone_id'] . "' OR zone_id = '0')");
			if (!$query->num_rows) {
				return array();
			}
		}

		return array(
			'code'       => 'ck_yookassa',
			'title'      => $this->language->get('text_title'),
			'terms'      => '',
			'sort_order' => $this->config->get('payment_ck_yookassa_sort_order')
		);
	}

	public function table() {
		$this->db->query("CREATE TABLE IF NOT EXISTS `" . DB_PREFIX . "ck_yookassa` (
			`payment_id` VARCHAR(64) NOT NULL,
			`order_id` INT(11) NOT NULL,
			`status` VARCHAR(32) NOT NULL DEFAULT '',
			`amount` DECIMAL(15,2) NOT NULL DEFAULT '0.00',
			`date_added` DATETIME NOT NULL,
			PRIMARY KEY (`payment_id`), KEY `order_id` (`order_id`)
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
	}

	public function rub($value) {
		return round($this->currency->format($value, 'RUB', '', false), 2);
	}

	public function money($v) {
		return number_format($v, 2, '.', '');
	}

	// Запрос к API ЮKassa. Возвращает массив ответа или null.
	public function api($method, $path, $body = null, $idem = '') {
		$ch = curl_init(self::API . $path);
		$headers = array('Content-Type: application/json');
		if ($idem !== '') {
			$headers[] = 'Idempotence-Key: ' . $idem;
		}
		curl_setopt_array($ch, array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_CUSTOMREQUEST  => $method,
			CURLOPT_USERPWD        => trim($this->config->get('payment_ck_yookassa_shop_id')) . ':' . trim($this->config->get('payment_ck_yookassa_secret_key')),
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_CONNECTTIMEOUT => 10,
			CURLOPT_TIMEOUT        => 30
		));
		if ($body !== null) {
			curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body, JSON_UNESCAPED_UNICODE));
		}
		$raw = curl_exec($ch);
		$code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
		$err = curl_error($ch);
		curl_close($ch);
		$res = json_decode((string)$raw, true);
		if ($code < 200 || $code >= 300 || !is_array($res)) {
			$this->log->write('ЮKassa: ' . $method . ' ' . $path . ' → HTTP ' . $code . ' ' . ($err ?: mb_substr((string)$raw, 0, 500)));
			return null;
		}
		return $res;
	}

	// Состав чека по 54-ФЗ: товары с фасовкой и платная доставка
	public function receipt($order, $sum) {
		$this->load->model('checkout/order');
		$vat = (int)$this->config->get('payment_ck_yookassa_vat_code') ?: 1;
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
			$qty = (float)$p['quantity'];
			$items[] = array(
				'description'     => mb_substr($name, 0, 128),
				'quantity'        => $qty,
				'sum'             => $this->rub($p['total'] + $p['tax'] * $p['quantity']),
				'vat_code'        => $vat,
				'payment_mode'    => 'full_payment',
				'payment_subject' => 'commodity'
			);
		}
		foreach ($this->model_checkout_order->getOrderTotals($order['order_id']) as $t) {
			if ($t['code'] == 'shipping' && $t['value'] > 0) {
				$items[] = array('description' => mb_substr($t['title'], 0, 128), 'quantity' => 1, 'sum' => $this->rub($t['value']),
					'vat_code' => $vat, 'payment_mode' => 'full_payment', 'payment_subject' => 'service');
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
		foreach ($items as &$i) {
			// В ЮKassa в чеке указывается цена за единицу
			$i['amount'] = array('value' => $this->money($i['sum'] / $i['quantity']), 'currency' => 'RUB');
			if (abs(round($i['sum'] / $i['quantity'], 2) * $i['quantity'] - $i['sum']) > 0.001) {
				// цена не делится на количество без остатка — передаём одной позицией
				$i['amount']['value'] = $this->money($i['sum']);
				$i['description'] = mb_substr($i['description'] . ' × ' . (float)$i['quantity'], 0, 128);
				$i['quantity'] = 1;
			}
			unset($i['sum']);
		}
		unset($i);
		$r = array('customer' => array(), 'items' => $items);
		if (!empty($order['email'])) {
			$r['customer']['email'] = $order['email'];
		}
		if (!empty($order['telephone'])) {
			$phone = preg_replace('/\D+/', '', $order['telephone']);
			if (strlen($phone) == 11 && $phone[0] == '8') {
				$phone = '7' . substr($phone, 1);
			}
			if (strlen($phone) >= 10) {
				$r['customer']['phone'] = $phone;
			}
		}
		if (!$r['customer']) {
			return null;
		}
		if ($this->config->get('payment_ck_yookassa_tax_system')) {
			$r['tax_system_code'] = (int)$this->config->get('payment_ck_yookassa_tax_system');
		}
		return $r;
	}

	// Создаёт платёж и возвращает ссылку на страницу оплаты
	public function create($order) {
		$this->table();
		$sum = $this->rub($order['total']);
		$id = (int)$order['order_id'];
		$body = array(
			'amount'       => array('value' => $this->money($sum), 'currency' => 'RUB'),
			'capture'      => true,
			'confirmation' => array('type' => 'redirect', 'return_url' => str_replace('&amp;', '&', $this->url->link('extension/payment/ck_yookassa/back', 'order_id=' . $id, true))),
			'description'  => 'Заказ №' . $id . ' в магазине ЧАЙКИНО',
			'metadata'     => array('order_id' => (string)$id)
		);
		if ($this->config->get('payment_ck_yookassa_receipt')) {
			$receipt = $this->receipt($order, $sum);
			if ($receipt) {
				$body['receipt'] = $receipt;
			}
		}
		$res = $this->api('POST', 'payments', $body, $id . '-' . bin2hex(random_bytes(8)));
		if (!$res || empty($res['id']) || empty($res['confirmation']['confirmation_url'])) {
			return null;
		}
		$this->db->query("INSERT INTO `" . DB_PREFIX . "ck_yookassa` SET payment_id = '" . $this->db->escape($res['id']) . "', order_id = '" . $id . "', status = '" . $this->db->escape($res['status']) . "', amount = '" . (float)$sum . "', date_added = NOW()");
		return $res['confirmation']['confirmation_url'];
	}

	// Свежий статус платежа прямо из ЮKassa и смена статуса заказа
	public function sync($payment_id) {
		$this->table();
		$pay = $this->api('GET', 'payments/' . rawurlencode($payment_id));
		if (!$pay || empty($pay['id'])) {
			return null;
		}
		$q = $this->db->query("SELECT * FROM `" . DB_PREFIX . "ck_yookassa` WHERE payment_id = '" . $this->db->escape($pay['id']) . "'");
		if (!$q->num_rows || !isset($pay['metadata']['order_id']) || (int)$pay['metadata']['order_id'] != (int)$q->row['order_id']) {
			$this->log->write('ЮKassa: платёж ' . $pay['id'] . ' не найден среди платежей магазина');
			return null;
		}
		$order_id = (int)$q->row['order_id'];
		$this->db->query("UPDATE `" . DB_PREFIX . "ck_yookassa` SET status = '" . $this->db->escape($pay['status']) . "' WHERE payment_id = '" . $this->db->escape($pay['id']) . "'");

		$this->load->model('checkout/order');
		$order = $this->model_checkout_order->getOrder($order_id);
		if (!$order) {
			return $pay;
		}
		$paid = (int)$this->config->get('payment_ck_yookassa_paid_status_id') ?: 2;
		if ($pay['status'] == 'succeeded' && !empty($pay['paid'])) {
			if (abs((float)$pay['amount']['value'] - (float)$q->row['amount']) > 0.01 || $pay['amount']['currency'] != 'RUB') {
				$this->log->write('ЮKassa: сумма платежа ' . $pay['id'] . ' не совпадает с заказом ' . $order_id);
				return $pay;
			}
			if ((int)$order['order_status_id'] != $paid) {
				$this->model_checkout_order->addOrderHistory($order_id, $paid, 'Оплачено через ЮKassa: ' . $pay['amount']['value'] . ' ₽, платёж ' . $pay['id'], true);
			}
		} elseif ($pay['status'] == 'canceled') {
			$cancel = (int)$this->config->get('payment_ck_yookassa_canceled_status_id');
			// Отмена одной попытки не трогает заказ, если он уже оплачен другой
			$ok = $this->db->query("SELECT 1 FROM `" . DB_PREFIX . "ck_yookassa` WHERE order_id = '" . $order_id . "' AND status = 'succeeded'")->num_rows;
			if ($cancel && !$ok && (int)$order['order_status_id'] != $paid && (int)$order['order_status_id'] != $cancel) {
				$why = isset($pay['cancellation_details']['reason']) ? ' (' . $pay['cancellation_details']['reason'] . ')' : '';
				$this->model_checkout_order->addOrderHistory($order_id, $cancel, 'Оплата через ЮKassa не прошла' . $why, false);
			}
		}
		return $pay;
	}

	public function lastPayment($order_id) {
		$this->table();
		$q = $this->db->query("SELECT payment_id FROM `" . DB_PREFIX . "ck_yookassa` WHERE order_id = '" . (int)$order_id . "' ORDER BY date_added DESC LIMIT 1");
		return $q->num_rows ? $q->row['payment_id'] : '';
	}
}
