<?php
// ЧАЙКИНО: доставка СДЭК и Почтой России. Стоимость — по тарифу службы, покупатель оплачивает её при получении.
class ModelExtensionShippingCkDelivery extends Model {
	function getQuote($address) {
		$this->load->language('extension/shipping/ck_delivery');

		$quote_data = array();
		foreach (array('cdek', 'post') as $c) {
			$quote_data[$c] = array(
				'code'         => 'ck_delivery.' . $c,
				'title'        => $this->language->get('text_' . $c),
				'cost'         => 0.00,
				'tax_class_id' => 0,
				'text'         => $this->language->get('text_cost')
			);
		}

		return array(
			'code'       => 'ck_delivery',
			'title'      => $this->language->get('text_title'),
			'quote'      => $quote_data,
			'sort_order' => (int)$this->config->get('shipping_ck_delivery_sort_order'),
			'error'      => false
		);
	}
}
