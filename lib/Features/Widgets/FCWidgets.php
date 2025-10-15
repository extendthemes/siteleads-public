<?php

namespace SiteLeads\Features\Widgets;

use SiteLeads\Core\AssetsRegistry;
use SiteLeads\Core\DataHelper;
use SiteLeads\Core\LodashBasic;
use SiteLeads\Core\Singleton;
use SiteLeads\Utils;

class FCWidgets extends DataHelper {
	use Singleton;


	protected $settingPath = 'widgets';
	/**
	 * @var FCWidget[]
	 */
	public $widgets = null;

	protected function __construct() {
		parent::__construct();

		add_action( 'wp_enqueue_scripts', array( $this, 'addFrontendAssets' ) );

		add_action( 'wp_footer', array( $this, 'wp_footer' ), 200 );

	}

	public function wp_footer() {

				$allWidgetsIds   = $this->getWidgetIds();
				$previewWidgetId = $this->getWidgetInPreviewMode();

				$firstWidgetId = LodashBasic::get( $allWidgetsIds, 0 );
		if ( empty( $previewWidgetId ) && empty( $firstWidgetId ) ) {
			return;
		}

		if ( ! $firstWidgetId && $previewWidgetId ) {
			$firstWidgetId = $previewWidgetId;
		}

				$widgetHelper    = new FCWidget( $firstWidgetId );
				$screenAlignment = $widgetHelper->getStyle( 'position', null, array( 'styledComponent' => 'icon' ) );

		?>
				<div id="siteleads-root" class="--siteleads-root-alignment-<?php echo esc_attr( $screenAlignment ); ?>">
					<div class="siteleads-inner">
						<div class="siteleads-fc-widgets">
							<?php $this->printWidgets(); ?>
						</div>
					</div>
				</div>
				<?php
	}

	public function getWidgetInPreviewMode() {
		return Utils::getPreviewedWidgetId();
	}

	public function getWidgets() {

		$widgetIds       = $this->getProp( 'ids' );
		$previewWidgetId = $this->getWidgetInPreviewMode();
		if ( ! $previewWidgetId && ! is_array( $widgetIds ) ) {
			return array();
		}

		if ( $previewWidgetId ) {
			$widgetIds = array( $previewWidgetId );
		}

		$widgets = array_map(
			function ( $id ) {
				return new FCWidget( $id );
			},
			$widgetIds
		);

		$this->widgets = $widgets;

		return $this->widgets;
	}


	public function printWidgets() {

		$widgets = $this->getWidgets();
		if ( ! is_array( $widgets ) ) {
			return;
		}
		foreach ( $widgets as $widget ) {
			if ( $widget->getIsEnabled() ) {
				$widget->printWidget();
			}
		}

	}


	public function addFrontendAssets() {
		$name = 'frontend/widgets';

		AssetsRegistry::enqueueAssetGroup( $name );

		$widgets_data = array();
		foreach ( FCWidgets::getWidgetList() as $widget ) {
			$widgets_data[ $widget['id'] ] = $widget;
		}

		wp_localize_script(
			AssetsRegistry::getAssetHandle( $name ),
			'siteLeadsData',
			array_merge(
				array(
					'ajax_url'          => admin_url( 'admin-ajax.php' ),
					'site_name'         => get_bloginfo( 'name' ),
					'track_event_nonce' => wp_create_nonce( 'siteleads_track_event' ),
				),
				$widgets_data
			)
		);
	}

	public static function getInstance() {
		if ( ! self::$instance ) {

			self::$instance = new self();
		}

		return self::$instance;
	}

	public static function load() {
		return self::getInstance();
	}


	public function getWidgetIds() {
		return $this->getProp( 'ids', array() );
	}

	static function getWidgetList() {
		$pluginData = DataHelper::getDataFromDatabase();
		$ids        = LodashBasic::get( $pluginData, 'widgets.props.ids', array() );

		$widgets = array_map(
			function ( $id ) use ( $pluginData ) {
				$data = LodashBasic::get( $pluginData, $id, array() );

				return array_merge(
					$data,
					array(
						'id' => $id,
					)
				);
			},
			$ids
		);

		return $widgets;
	}
}
