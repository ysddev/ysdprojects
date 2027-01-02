<?php
// ЧАЙКИНО: карта сайта /sitemap.xml для Яндекса и Google. Товары, разделы и страницы попадают в неё сами.
class ControllerExtensionFeedGoogleSitemap extends Controller {
	private $seen = array();

	private function row($loc, $mod = '', $img = '') {
		if (!$loc || isset($this->seen[$loc])) {
			return '';
		}
		$this->seen[$loc] = 1;
		$t = $mod ? strtotime($mod) : 0;
		return "<url>\n  <loc>" . $loc . "</loc>\n" . ($t > 0 ? '  <lastmod>' . date('Y-m-d', $t) . "</lastmod>\n" : '')
			. ($img ? '  <image:image><image:loc>' . htmlspecialchars($img, ENT_XML1 | ENT_QUOTES, 'UTF-8', false) . "</image:loc></image:image>\n" : '') . "</url>\n";
	}

	public function index() {
		$base = $this->request->server['HTTPS'] ? $this->config->get('config_ssl') : $this->config->get('config_url');
		$this->load->model('catalog/product');
		$this->load->model('catalog/category');
		$this->load->model('catalog/information');

		$out = $this->row($base) . $this->cats(0);
		foreach ($this->model_catalog_product->getProducts() as $p) {
			$img = $p['image'] && is_file(DIR_IMAGE . html_entity_decode($p['image'], ENT_QUOTES, 'UTF-8')) ? $base . 'image/' . implode('/', array_map('rawurlencode', explode('/', html_entity_decode($p['image'], ENT_QUOTES, 'UTF-8')))) : '';
			$out .= $this->row($this->url->link('product/product', 'product_id=' . $p['product_id']), $p['date_modified'], $img);
		}
		$q = $this->db->query("SELECT i.information_id FROM " . DB_PREFIX . "information i LEFT JOIN " . DB_PREFIX . "information_to_store s ON (i.information_id = s.information_id) WHERE i.status = '1' AND s.store_id = '" . (int)$this->config->get('config_store_id') . "' ORDER BY i.sort_order, i.information_id");
		foreach ($q->rows as $i) {
			$out .= $this->row($this->url->link('information/information', 'information_id=' . $i['information_id']));
		}

		$this->response->addHeader('Content-Type: application/xml; charset=utf-8');
		$this->response->setOutput('<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' . "\n" . $out . '</urlset>');
	}

	private function cats($parent) {
		$out = '';
		foreach ($this->model_catalog_category->getCategories($parent) as $c) {
			// Пустые разделы в поиск не отдаём
			if ($this->model_catalog_product->getTotalProducts(array('filter_category_id' => $c['category_id'], 'filter_sub_category' => true))) {
				$out .= $this->row($this->url->link('product/category', 'path=' . $c['category_id']), $c['date_modified']);
			}
			$out .= $this->cats($c['category_id']);
		}
		return $out;
	}
}
