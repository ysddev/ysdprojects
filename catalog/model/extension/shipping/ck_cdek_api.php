<?php
// ЧАЙКИНО: запросы к API СДЭК 2.0. Общий класс для витрины и панели.
class CkCdekApi {
	private $cache;
	private $log;
	private $account;
	private $secure;
	private $timeout;
	public $error = '';

	public function __construct($registry, $account, $secure, $timeout = 8) {
		$this->cache = $registry->get('cache');
		$this->log = $registry->get('log');
		$this->account = trim((string)$account);
		$this->secure = trim((string)$secure);
		$this->timeout = $timeout;
	}

	public function ready() {
		return $this->account !== '' && $this->secure !== '';
	}

	private function base() {
		return defined('CK_CDEK_API') ? CK_CDEK_API : 'https://api.cdek.ru/v2/';
	}

	private function send($method, $url, $headers, $body = null) {
		$ch = curl_init($url);
		curl_setopt_array($ch, array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_CUSTOMREQUEST  => $method,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_CONNECTTIMEOUT => 5,
			CURLOPT_TIMEOUT        => $this->timeout,
			CURLOPT_ENCODING       => ''
		));
		if ($body !== null) {
			curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
		}
		$raw = curl_exec($ch);
		$code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
		$err = curl_error($ch);
		curl_close($ch);
		return array($code, (string)$raw, $err);
	}

	private function token($fresh = false) {
		$key = 'ck_cdek.token.' . md5($this->base() . $this->account . '|' . $this->secure);
		$t = $fresh ? null : $this->cache->get($key);
		if (is_array($t) && !empty($t['token']) && $t['till'] > time()) {
			return $t['token'];
		}
		list($code, $raw, $err) = $this->send('POST', $this->base() . 'oauth/token', array('Content-Type: application/x-www-form-urlencoded'),
			http_build_query(array('grant_type' => 'client_credentials', 'client_id' => $this->account, 'client_secret' => $this->secure), '', '&'));
		$r = json_decode($raw, true);
		if ($code != 200 || empty($r['access_token'])) {
			$this->error = ($code == 400 || $code == 401) ? 'СДЭК не принял ключи (ответ ' . $code . ')' : 'СДЭК не ответил' . ($code ? ' (ответ ' . $code . ')' : '');
			$this->log->write('СДЭК: вход, HTTP ' . $code . ' ' . $err);
			return '';
		}
		$this->cache->set($key, array('token' => $r['access_token'], 'till' => time() + max(60, (int)$r['expires_in'] - 300)));
		return $r['access_token'];
	}

	// Проверка ключей живым запросом, мимо кэша
	public function login() {
		$this->error = '';
		return $this->ready() && $this->token(true) !== '';
	}

	// Возвращает массив ответа или null, если СДЭК недоступен или вернул ошибку
	public function call($method, $path, $data = array()) {
		$this->error = '';
		if (!$this->ready()) {
			$this->error = 'Не указаны ключи СДЭК';
			return null;
		}
		for ($i = 0; $i < 2; $i++) {
			$token = $this->token($i > 0);
			if ($token === '') {
				return null;
			}
			$h = array('Authorization: Bearer ' . $token, 'Accept: application/json');
			if ($method == 'GET') {
				list($code, $raw, $err) = $this->send('GET', $this->base() . $path . ($data ? '?' . http_build_query($data, '', '&') : ''), $h);
			} else {
				$h[] = 'Content-Type: application/json';
				list($code, $raw, $err) = $this->send($method, $this->base() . $path, $h, json_encode($data, JSON_UNESCAPED_UNICODE));
			}
			if ($code != 401) {
				break;
			}
		}
		$r = json_decode($raw, true);
		if ($code < 200 || $code >= 300 || !is_array($r)) {
			$msg = isset($r['errors'][0]['message']) ? $r['errors'][0]['message'] : ($err ?: 'ответ ' . $code);
			$this->error = 'СДЭК: ' . $msg;
			$this->log->write('СДЭК: ' . $method . ' ' . $path . ' HTTP ' . $code . ' ' . $msg);
			return null;
		}
		return $r;
	}

	private function cached($key, $fn) {
		$key = 'ck_cdek.' . $key;
		$v = $this->cache->get($key);
		if (is_array($v) && isset($v['v'])) {
			return $v['v'];
		}
		$r = $fn();
		if ($r !== null) {
			$this->cache->set($key, array('v' => $r));
		}
		return $r;
	}

	private function city($c) {
		$city = isset($c['city']) ? $c['city'] : '';
		$full = isset($c['full_name']) ? $c['full_name'] : $city . (!empty($c['region']) && $c['region'] != $city ? ', ' . $c['region'] : '');
		if ($city === '') {
			$city = trim(explode(',', $full)[0]);
		}
		// «Киров, Кировская область, Россия» → без страны
		$full = preg_replace('/,\s*(Россия|Российская Федерация)\s*$/u', '', $full);
		return array('code' => (int)$c['code'], 'city' => $city, 'region' => isset($c['region']) ? $c['region'] : '', 'name' => $full);
	}

	public function cities($filter) {
		return $this->cached('cities.' . md5(json_encode($filter)), function () use ($filter) {
			$r = $this->call('GET', 'location/cities', $filter + array('size' => 20, 'page' => 0, 'lang' => 'rus'));
			if ($r === null) {
				return null;
			}
			$out = array();
			foreach ($r as $c) {
				if (is_array($c) && !empty($c['code'])) {
					$out[] = $this->city($c);
				}
			}
			return $out;
		});
	}

	public function suggest($name, $country = 'RU') {
		return $this->cached('suggest.' . md5($country . '|' . mb_strtolower($name)), function () use ($name, $country) {
			$r = $this->call('GET', 'location/suggest/cities', array('name' => $name, 'country_code' => $country));
			if ($r === null) {
				return null;
			}
			$out = array();
			foreach (array_slice($r, 0, 12) as $c) {
				if (is_array($c) && !empty($c['code'])) {
					$out[] = $this->city($c);
				}
			}
			return $out;
		});
	}

	// Пункты выдачи города: только то, что нужно витрине
	public function points($city_code) {
		return $this->cached('points.' . (int)$city_code, function () use ($city_code) {
			$r = $this->call('GET', 'deliverypoints', array('city_code' => (int)$city_code, 'type' => 'PVZ', 'is_handout' => 'true', 'lang' => 'rus'));
			if ($r === null) {
				return null;
			}
			$out = array();
			foreach ($r as $p) {
				if (empty($p['code']) || empty($p['location']['address']) || (isset($p['is_handout']) && !$p['is_handout']) || (isset($p['type']) && $p['type'] != 'PVZ')) {
					continue;
				}
				$l = $p['location'];
				$out[] = array(
					'c' => $p['code'],
					'a' => $l['address'],
					'y' => round((float)(isset($l['latitude']) ? $l['latitude'] : 0), 6),
					'x' => round((float)(isset($l['longitude']) ? $l['longitude'] : 0), 6),
					't' => isset($p['work_time']) ? $p['work_time'] : '',
					'm' => isset($p['nearest_metro_station']) ? $p['nearest_metro_station'] : (isset($p['nearest_station']) ? $p['nearest_station'] : ''),
					'w' => isset($p['weight_max']) ? (float)$p['weight_max'] : 0
				);
			}
			return $out;
		});
	}

	// Цена с НДС и срок в рабочих днях. false — тариф для этого города недоступен, null — СДЭК не ответил.
	public function tariff($code, $from, $to, $packages) {
		$body = array('type' => 1, 'currency' => 1, 'tariff_code' => (int)$code, 'from_location' => array('code' => (int)$from),
			'to_location' => array('code' => (int)$to), 'packages' => $packages);
		$r = $this->cached('tariff.' . md5($this->account . json_encode($body)), function () use ($body) {
			$r = $this->call('POST', 'calculator/tariff', $body);
			if ($r === null) {
				// Отказ по тарифу — это ответ, а не сбой
				return preg_match('/ответ (0|401|403|429|5\d\d)|не ответил|ключи|timed out|resolve|connect/ui', $this->error) ? null : array('no' => $this->error);
			}
			$sum = !empty($r['total_sum']) ? $r['total_sum'] : (isset($r['delivery_sum']) ? $r['delivery_sum'] : 0);
			if (!empty($r['errors']) || $sum <= 0) {
				return array('no' => isset($r['errors'][0]['message']) ? $r['errors'][0]['message'] : 'нет цены');
			}
			return array('sum' => (float)$sum, 'min' => (int)(isset($r['period_min']) ? $r['period_min'] : 0), 'max' => (int)(isset($r['period_max']) ? $r['period_max'] : 0));
		});
		if ($r === null) {
			return null;
		}
		if (isset($r['no'])) {
			$this->error = $r['no'];
			return false;
		}
		return $r;
	}
}
