<?php
// ЧАЙКИНО: база покупателей из заказов и регистраций с выгрузкой в Excel (CSV)
class ControllerExtensionReportCkCustomers extends Controller {
	private function rows() {
		$p = DB_PREFIX;
		$list = array();
		$q = $this->db->query("SELECT firstname, lastname, telephone, email, comment, date_added FROM {$p}order WHERE order_status_id > 0 ORDER BY date_added");
		foreach ($q->rows as $o) {
			$key = mb_strtolower(trim($o['email'])) ?: preg_replace('/\D/', '', $o['telephone']);
			if (!$key) continue;
			if (!isset($list[$key])) {
				$list[$key] = array('firstname' => $o['firstname'], 'lastname' => $o['lastname'], 'telephone' => $o['telephone'], 'email' => $o['email'], 'orders' => 0, 'last' => '', 'ads' => 'нет');
			}
			$list[$key]['orders']++;
			$list[$key]['last'] = date('d.m.Y', strtotime($o['date_added']));
			$list[$key]['telephone'] = $o['telephone'] ?: $list[$key]['telephone'];
			if (preg_match('/согласие на рассылку: (да|нет)/u', $o['comment'], $m)) $list[$key]['ads'] = $m[1];
		}
		$q = $this->db->query("SELECT firstname, lastname, telephone, email, newsletter FROM {$p}customer");
		foreach ($q->rows as $c) {
			$key = mb_strtolower(trim($c['email']));
			if (!$key) continue;
			if (!isset($list[$key])) {
				$list[$key] = array('firstname' => $c['firstname'], 'lastname' => $c['lastname'], 'telephone' => $c['telephone'], 'email' => $c['email'], 'orders' => 0, 'last' => '', 'ads' => 'нет');
			}
			if ($c['newsletter']) $list[$key]['ads'] = 'да';
		}
		return array_values($list);
	}

	public function report() {
		$data['rows'] = $this->rows();
		$data['csv'] = $this->url->link('extension/report/ck_customers/csv', 'user_token=' . $this->session->data['user_token'], true);
		$data['csv_ads'] = $this->url->link('extension/report/ck_customers/csv', 'user_token=' . $this->session->data['user_token'] . '&ads=1', true);
		return $this->load->view('extension/report/ck_customers', $data);
	}

	public function csv() {
		if (!$this->user->hasPermission('access', 'extension/report/ck_customers')) {
			$this->response->redirect($this->url->link('error/permission', 'user_token=' . $this->session->data['user_token'], true));
			return;
		}
		$rows = $this->rows();
		if (!empty($this->request->get['ads'])) {
			$rows = array_filter($rows, function ($r) { return $r['ads'] == 'да'; });
		}
		$out = "\xEF\xBB\xBF" . "Имя;Фамилия;Телефон;Email;Заказов;Последний заказ;Согласие на рассылку\r\n";
		foreach ($rows as $r) {
			$out .= implode(';', array_map(function ($v) { return '"' . str_replace('"', '""', html_entity_decode((string)$v, ENT_QUOTES, 'UTF-8')) . '"'; },
				array($r['firstname'], $r['lastname'], $r['telephone'], $r['email'], $r['orders'], $r['last'], $r['ads']))) . "\r\n";
		}
		$this->response->addHeader('Content-Type: text/csv; charset=utf-8');
		$this->response->addHeader('Content-Disposition: attachment; filename="chaikino-pokupateli-' . date('Y-m-d') . '.csv"');
		$this->response->setOutput($out);
	}

	// страница настроек не нужна: отчёт включается установкой
	public function index() {
		$this->response->redirect($this->url->link('report/report', 'user_token=' . $this->session->data['user_token'] . '&code=ck_customers', true));
	}
}
