<?php

namespace SiteLeads\Core;

use SiteLeads\Constants;
use SiteLeads\Utils;

class Activation {
	use Singleton;

	protected function __construct() {
		register_activation_hook( SITELEADS_ENTRY_FILE, array( $this, 'onActivate' ) );

	}


	public function onActivate() {
		$this->loadDefaultData();
	}

	public function loadDefaultData() {
		$query = new \WP_Query(
			array(
				'post_type'     => Constants::$siteLeadsDataPostType,
				'post_status'   => array( 'draft', 'publish' ),
				'no_found_rows' => true,
				'post_per_page' => 1,

			)
		);

		if ( ! $query->have_posts() ) {
				$this->insertDefaultData();
		}
	}

	public function insertDefaultData() {
		$content     = file_get_contents( Utils::getFilePath( 'defaults/default-data.json' ) );
		$postContent = json_encode( json_decode( $content, true ), JSON_FORCE_OBJECT );
		wp_insert_post(
			array(
				'post_content' => $postContent, // remove the pretty prints
				'post_status'  => 'publish',
				'post_type'    => Constants::$siteLeadsDataPostType,
				'post_name'    => Constants::$siteLeadsDataPostType,
				'post_title'   => __( 'SiteLeads data', 'siteleads' ),
			),
			true
		);
	}

}
