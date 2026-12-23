<?php
class ControllerCommonHome extends Controller {
	public function index() {
		$this->document->setTitle($this->config->get('config_meta_title'));
		$this->document->setDescription($this->config->get('config_meta_description'));
		$this->document->setKeywords($this->config->get('config_meta_keyword'));

		if (isset($this->request->get['route'])) {
			$this->document->addLink($this->config->get('config_url'), 'canonical');
		}

		// ЧАЙКИНО: фото первого экрана меняется в Дизайн → Баннеры → «Главная — первый экран»
		$data['hero'] = '';
		$data['hero_alt'] = '';
		$data['hero_custom'] = false;
		$q = $this->db->query("SELECT banner_id FROM `" . DB_PREFIX . "banner` WHERE name = 'Главная — первый экран' AND status = 1 LIMIT 1");
		if ($q->num_rows) {
			$this->load->model('design/banner');
			foreach ($this->model_design_banner->getBanner($q->row['banner_id']) as $b) {
				if ($b['image'] && is_file(DIR_IMAGE . $b['image'])) {
					$data['hero'] = 'image/' . str_replace(' ', '%20', $b['image']);
					$data['hero_alt'] = $b['title'];
					$data['hero_custom'] = basename($b['image']) != 'hero-1.webp';
					break;
				}
			}
		}

		$data['column_left'] = $this->load->controller('common/column_left');
		$data['column_right'] = $this->load->controller('common/column_right');
		$data['content_top'] = $this->load->controller('common/content_top');
		$data['content_bottom'] = $this->load->controller('common/content_bottom');
		$data['footer'] = $this->load->controller('common/footer');
		$data['header'] = $this->load->controller('common/header');

		$this->response->setOutput($this->load->view('common/home', $data));
	}
}
