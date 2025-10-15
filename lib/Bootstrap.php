<?php

namespace SiteLeads;

use SiteLeads\Admin\Admin;
use SiteLeads\Core\Activation;
use SiteLeads\Core\AssetsRegistry;
use SiteLeads\Core\Singleton;
use SiteLeads\Features\Features;
use SiteLeads\Core\SvgFilter;



class Bootstrap {
	use Singleton;

	protected function __construct() {

		Activation::load();
		Admin::load();
		AssetsRegistry::load();
		SvgFilter::load();
		Features::load();
	}


	public static function load() {

		return self::getInstance();
	}
}
