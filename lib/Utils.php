<?php

namespace SiteLeads;

use IlluminateAgnostic\Arr\Support\Arr;
use SiteLeads\Core\AssetsRegistry;

class Utils {


	public static function getFilePath( $path ) {
		return SITELEADS_ROOT_DIR . "$path";
	}

	public static function getUrl( $path ) {
		return SITELEADS_ROOT_URL . "/$path";
	}


	public static function getAssetName( $name ) {
		return AssetsRegistry::getAssetHandle( $name );
	}

	public static function isSiteLeadsAdminPage() {
		global $pagenow;

		if ( substr( $pagenow, 0, - 4 ) === 'admin' ) {
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$page = Arr::get( $_REQUEST, 'page', false );

			$available_pages = array(
				'siteleads',
			);

			return in_array( $page, $available_pages, true );
		}

		return false;
	}

	public static function getIconAsset( $filename, $url = false ) {

		$svg_path = SITELEADS_ROOT_DIR . 'assets/icons/' . $filename;
		if ( $url ) {
			$svg_path = $url;
		}

		$ret = '<!-- SVG not found -->';
		if ( file_exists( $svg_path ) || $url ) {
			$ret = file_get_contents( $svg_path );
		}

		return $ret;
	}

	public static function getAssetFile( $filename ) {

		$file_path = SITELEADS_ROOT_DIR . 'assets/' . $filename;

		if ( file_exists( $file_path ) ) {
			return file_get_contents( $file_path );
		} else {
			return '<!-- FILE not found -->';
		}
	}

	/**
	 * Returns the widget ID if in preview mode, null if preview mode but no widget ID, false if not in preview mode
	 *
	 * @return string|null|false
	 */
	public static function getPreviewedWidgetId() {

		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$nonce = isset( $_GET['security'] ) ? sanitize_text_field( wp_unslash( $_GET['security'] ) ) : '';
		$valid = wp_verify_nonce( $nonce, 'events_nonce' );

		if ( ! $valid ) {
			return false;
		}

		$preview = isset( $_GET['preview'] ) ? true : false;

		if ( $preview ) {
			$widgetId = isset( $_GET['widgetId'] ) ? sanitize_text_field( wp_unslash( $_GET['widgetId'] ) ) : null;

			if ( $widgetId ) {
				return $widgetId;
			}

			return null;
		}

		return false;
	}


}
