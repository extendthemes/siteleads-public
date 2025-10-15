<?php

namespace SiteLeads\Admin;

use SiteLeads\Constants;
use SiteLeads\Core\AssetsRegistry;
use SiteLeads\Core\Singleton;
use SiteLeads\Features\Widgets\FCWidgets;
use SiteLeads\Utils;

class Admin {
	use Singleton;

	protected function __construct() {

		$this->bootstrap();
	}

	public function bootstrap() {

		add_action( 'init', array( $this, 'registerPostType' ), 9 );
		add_action( 'admin_enqueue_scripts', array( $this, 'loadGeneralAdminStyles' ) );

		add_action( 'admin_menu', array( $this, 'addMenuPage' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'loadAdminScripts' ) );

		if ( Utils::isSiteLeadsAdminPage() ) {
			add_action( 'admin_init', array( $this, 'checkContentExistence' ) );
			add_filter( 'admin_body_class', array( $this, 'addAdminBodyClass' ), 10, 1 );
		}

		add_filter( 'plugin_row_meta', array( $this, 'addBuildNumberToInPluginsList' ), 10, 4 );
	}


	public function checkContentExistence() {
		$post_type = Constants::$siteLeadsDataPostType;

		$instance_id = get_posts(
			array(
				'post_type'      => $post_type,
				'posts_per_page' => 1,
				'post_status'    => 'any',
				'fields'         => 'ids',
			)
		);
		if ( empty( $instance_id ) && current_user_can( 'edit_posts' ) ) {

			$content     = file_get_contents( Utils::getFilePath( 'defaults/default-data.json' ) );
			$postContent = json_encode( json_decode( $content, true ), JSON_FORCE_OBJECT );
			//create a default instance
			wp_insert_post(
				array(
					'post_type'    => $post_type,
					'post_status'  => 'publish',
					'post_title'   => 'SiteLeads Data',
					'post_name'    => $post_type,
					'post_author'  => get_current_user_id(),
					'post_content' => $postContent,
				)
			);
		}
	}

	public function addAdminBodyClass( $classes ) {
		return $classes . ' siteleads-wp-admin-page';
	}


	public function getBackendData() {
		$settings = array(
			'base_url'              => site_url(),
			'admin_url'             => admin_url(),
			'ajax_url'              => admin_url( 'admin-ajax.php' ),
			'plugin_url'            => SITELEADS_ROOT_URL,
			'admin_plugins_url'     => admin_url( 'plugins.php' ),
			'bpaNonce'              => wp_create_nonce( 'bpa_wp_nonce' ),
			'events_nonce'          => wp_create_nonce( 'events_nonce' ),
			'showDebug'             => defined( '\SITELEADS_DEBUG' ) && \SITELEADS_DEBUG,
			'siteLeadsDataPostType' => Constants::$siteLeadsDataPostType,
		);

		$widgets_data = array();
		foreach ( FCWidgets::getWidgetList() as $widget ) {
			$widgets_data[ $widget['id'] ] = $widget;
		}

		$settings['widgets'] = $widgets_data;

		return $settings;
	}

	public function loadBackendData() {
		$settings = $this->getBackendData();

		wp_add_inline_script(
			'jquery',
			sprintf(
				'window.siteLeadsUtils = %s;',
				wp_json_encode( $settings )
			)
		);
	}

	public function loadAdminScripts() {

		if ( ! Utils::isSiteLeadsAdminPage() ) {
			return;
		}

		AssetsRegistry::enqueueAssetGroup( 'admin-pages' );
		AssetsRegistry::addInlineScript(
			'admin-pages',
			'window.siteLeadsInit();'
		);

		wp_enqueue_media();

		$this->loadBackendData();

		$post_type   = Constants::$siteLeadsDataPostType;
		$instance_id = get_posts(
			array(
				'post_type'      => $post_type,
				'posts_per_page' => 1,
				'post_status'    => 'any',
				'fields'         => 'ids',
			)
		);
		$instance_id = ! empty( $instance_id ) ? $instance_id[0] : 0;

		$preload_data = array(
			'/wp/v2/types?context=view',
			'/wp/v2/types?context=edit',
			"/wp/v2/types/{$post_type}?context=edit",
		);

		if ( $instance_id ) {
			$preload_data[] = "/wp/v2/{$post_type}/{$instance_id}";
		}

		$context = new \WP_Block_Editor_Context();

		//Added in the 'wp-api-fetch' inline script
		if ( function_exists( 'block_editor_rest_api_preload' ) ) {
			\block_editor_rest_api_preload( $preload_data, $context );
		}
	}

	public function loadGeneralAdminStyles() {
		//load style we want on all admin pages
		AssetsRegistry::enqueueAssetGroup( 'admin/pages/all' );
	}

	public function registerPostType() {

		if ( post_type_exists( Constants::$siteLeadsDataPostType ) ) {
			return;
		}

		$args = array(
			'label'               => __( 'SiteLeads settings', 'siteleads' ),
			'public'              => false,
			'show_ui'             => false,
			'show_in_rest'        => true,
			'show_in_menu'        => false,
			'show_in_nav_menus'   => false,
			'rewrite'             => false,
			'exclude_from_search' => true,
			'publicly_queryable'  => false,
			'rest_base'           => Constants::$siteLeadsDataPostType,
			'capabilities'        => array(
				'read'                   => 'edit_theme_options',
				'create_posts'           => 'edit_theme_options',
				'edit_posts'             => 'edit_theme_options',
				'edit_published_posts'   => 'edit_theme_options',
				'delete_published_posts' => 'edit_theme_options',
				'edit_others_posts'      => 'edit_theme_options',
				'delete_others_posts'    => 'edit_theme_options',
			),
			'map_meta_cap'        => true,
		);

		register_post_type( Constants::$siteLeadsDataPostType, $args );

	}

	public function addMenuPage() {

		\add_menu_page(
			__( 'SiteLeads', 'siteleads' ),
			__( 'SiteLeads', 'siteleads' ),
			'manage_options',
			'siteleads',
			array( $this, 'loadAdminPage' ),
			// 'dashicons-cart',
			SITELEADS_ROOT_URL . '/assets/images/admin-menu-icon.svg',
			21
		);

		wp_add_inline_style(
			'admin-menu',
			implode(
				'',
				array(
					'#adminmenu a.toplevel_page_siteleads img { max-width: 20px; display: block;margin: 0; padding: 0; }',
					'#adminmenu  a.toplevel_page_siteleads .dashicons-before { display: flex; align-items: center;justify-content: center;}',
				)
			)
		);

	}

	public function loadAdminPage() {
		?>
		<div id="siteleads-page" class="--siteleads-is-loading" data-page="dashboard">
			<div class="siteleads-container">
				<div class="siteleads-loader"></div>
			</div>
		</div>
		<?php
	}



	public function addBuildNumberToInPluginsList( $plugin_meta, $plugin_file ) {
		$plugins_dir    = trailingslashit(
			wp_normalize_path( WP_CONTENT_DIR . '/plugins/' )
		);
		$image_hub_file = str_replace(
			$plugins_dir,
			'',
			wp_normalize_path( SITELEADS_ENTRY_FILE )
		);
		if ( $plugin_file === $image_hub_file ) {
			$plugin_meta[0] =
				"{$plugin_meta[0]} (build: " . SITELEADS_BUILD_NUMBER . ')';
		}

		return $plugin_meta;
	}
}
