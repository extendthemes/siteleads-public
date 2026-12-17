<?php

namespace SiteLeads;

use SiteLeads\Core\AssetsRegistry;
use SiteLeads\Core\Flags;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Utils {

	/**
	 * Nonce action of the widget preview URLs ( siteleads-preview / siteleads-live-preview ).
	 */
	const PREVIEW_NONCE_ACTION = 'siteleads_widget_preview';

	/**
	 * Query arg that carries the preview nonce.
	 */
	const PREVIEW_NONCE_ARG = 'siteleads-preview-nonce';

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
			$page = isset( $_REQUEST['page'] ) ? sanitize_text_field( wp_unslash( $_REQUEST['page'] ) ) : false;

			$available_pages = apply_filters(
				'siteleads_admin_pages',
				array(
					'siteleads',
					'siteleads-analytics',
					'siteleads-upgrade',
				)
			);

			return in_array( $page, $available_pages, true );
		}

		return false;
	}

	/**
	 * Returns the markup of an SVG icon bundled with the plugin. Only files inside assets/icons are
	 * read: names with other characters or that resolve outside that folder return an empty string.
	 *
	 * The markup is not escaped here: print it with Utils::printIconAsset() or
	 * wp_kses( $svg, Utils::getIconAllowedHtml() ).
	 */
	public static function getIconAsset( $filename ) {
		if ( ! is_string( $filename ) || ! preg_match( '#^[A-Za-z0-9_-]+(/[A-Za-z0-9_-]+)*\.svg$#', $filename ) ) {
			return '';
		}

		$icons_dir = realpath( SITELEADS_ROOT_DIR . 'assets/icons' );
		$svg_path  = realpath( SITELEADS_ROOT_DIR . 'assets/icons/' . $filename );

		if ( ! $icons_dir || ! $svg_path || 0 !== strpos( $svg_path, $icons_dir . DIRECTORY_SEPARATOR ) ) {
			return '';
		}

		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- local file bundled with the plugin
		return (string) file_get_contents( $svg_path );
	}

	public static function printIconAsset( $filename ) {
		echo wp_kses( self::getIconAsset( $filename ), self::getIconAllowedHtml() );
	}

	/**
	 * wp_kses() allowed elements and attributes for icon markup: the plugin's SVG icons, or an <img>
	 * of a custom icon, optionally in a wrapper <div> / <span>. Anything else (scripts, event
	 * handlers, foreign elements) is removed.
	 *
	 * @return array
	 */
	public static function getIconAllowedHtml() {
		static $allowed = null;

		if ( null !== $allowed ) {
			return $allowed;
		}

		$presentation = array(
			'id',
			'class',
			'fill',
			'fill-rule',
			'fill-opacity',
			'clip-rule',
			'clip-path',
			'mask',
			'stroke',
			'stroke-width',
			'stroke-linecap',
			'stroke-linejoin',
			'stroke-miterlimit',
			'stroke-opacity',
			'opacity',
			'transform',
			'data-name',
			'aria-hidden',
		);

		$elements = array(
			'svg'            => array( 'xmlns', 'xmlns:xlink', 'version', 'viewbox', 'width', 'height', 'x', 'y', 'preserveaspectratio', 'role', 'focusable', 'aria-label' ),
			'g'              => array(),
			'defs'           => array(),
			'title'          => array(),
			'path'           => array( 'd' ),
			'circle'         => array( 'cx', 'cy', 'r' ),
			'ellipse'        => array( 'cx', 'cy', 'rx', 'ry' ),
			'rect'           => array( 'x', 'y', 'width', 'height', 'rx', 'ry' ),
			'line'           => array( 'x1', 'y1', 'x2', 'y2' ),
			'polyline'       => array( 'points' ),
			'polygon'        => array( 'points' ),
			'lineargradient' => array( 'x1', 'y1', 'x2', 'y2', 'gradientunits', 'gradienttransform' ),
			'radialgradient' => array( 'cx', 'cy', 'r', 'fx', 'fy', 'gradientunits', 'gradienttransform' ),
			'stop'           => array( 'offset', 'stop-color', 'stop-opacity' ),
			'clippath'       => array( 'clippathunits' ),
			'mask'           => array( 'x', 'y', 'width', 'height', 'maskunits' ),
		);

		$allowed = array();
		foreach ( $elements as $element => $attributes ) {
			$allowed[ $element ] = array_fill_keys( array_merge( $attributes, $presentation ), true );
		}

		$allowed['img']  = array(
			'src'    => true,
			'alt'    => true,
			'class'  => true,
			'style'  => true,
			'width'  => true,
			'height' => true,
		);
		$allowed['div']  = array( 'class' => true );
		$allowed['span'] = array( 'class' => true );

		return $allowed;
	}

	/**
	 * Sanitizes decoded settings data (the widget / agent settings the admin app sends as JSON):
	 * keys keep only key characters, scalars keep their type, strings that hold markup go through
	 * wp_kses_post() (some settings, like the greeting texts, are HTML) and the rest through
	 * sanitize_textarea_field()-like cleaning that keeps the value otherwise unchanged.
	 *
	 * @param mixed $value Decoded JSON value.
	 * @param int   $depth Current depth, the data is not followed deeper than 32 levels.
	 *
	 * @return mixed
	 */
	public static function sanitizeSettingsData( $value, $depth = 0 ) {
		if ( $depth > 32 ) {
			return null;
		}

		if ( is_array( $value ) ) {
			$sanitized = array();
			foreach ( $value as $key => $item ) {
				$key = is_int( $key ) ? $key : preg_replace( '/[^A-Za-z0-9_.:-]/', '', (string) $key );
				if ( '' === $key ) {
					continue;
				}

				$sanitized[ $key ] = self::sanitizeSettingsData( $item, $depth + 1 );
			}

			return $sanitized;
		}

		if ( is_bool( $value ) || is_int( $value ) || is_float( $value ) || null === $value ) {
			return $value;
		}

		if ( ! is_string( $value ) ) {
			return null;
		}

		if ( false !== strpos( $value, '<' ) ) {
			return wp_kses_post( $value );
		}

		// Plain text: drop invalid UTF-8 and control characters, keep line breaks and spacing.
		$value = wp_check_invalid_utf8( $value );

		return preg_replace( '/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $value );
	}

	/**
	 * The attributes printed by printHtmlAttributes(), as a string.
	 *
	 * @param array $attributes Attribute name => value.
	 *
	 * @return string
	 */
	public static function htmlAttributesToString( $attributes ) {
		ob_start();
		self::printHtmlAttributes( $attributes );

		return trim( ob_get_clean() );
	}

	/**
	 * Prints HTML attributes, escaping each value for its context: URLs with esc_url() (only the
	 * protocols WordPress allows), the rest with esc_attr().
	 *
	 * @param array $attributes Attribute name => value.
	 */
	public static function printHtmlAttributes( $attributes ) {
		if ( ! is_array( $attributes ) ) {
			return;
		}

		foreach ( $attributes as $name => $value ) {
			$name = preg_replace( '/[^a-zA-Z0-9_:-]/', '', (string) $name );

			if ( '' === $name || is_array( $value ) || is_object( $value ) ) {
				continue;
			}

			// Same values as before: true => "1", null / false => "".
			$value = (string) $value;

			if ( in_array( strtolower( $name ), array( 'href', 'src' ), true ) ) {
				// The placeholder href of the links that only open something in the widget.
				if ( 'javascript:void(0);' === $value ) {
					echo ' ' . esc_attr( $name ) . '="javascript:void(0);"';
					continue;
				}

				echo ' ' . esc_attr( $name ) . '="' . esc_url( $value ) . '"';
				continue;
			}

			echo ' ' . esc_attr( $name ) . '="' . esc_attr( $value ) . '"';
		}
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
	 * Whether the current request may preview widgets: the user can manage SiteLeads and the
	 * request carries a valid preview nonce (added by the admin app to every preview URL).
	 *
	 * Unpublished and disabled widgets, and the unsaved settings of the editor, are only shown to
	 * requests that pass this check.
	 *
	 * @return bool
	 */
	public static function canPreviewWidgets() {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- this is the nonce, verified below
		$nonce = isset( $_GET[ self::PREVIEW_NONCE_ARG ] ) ? sanitize_text_field( wp_unslash( $_GET[ self::PREVIEW_NONCE_ARG ] ) ) : '';

		if ( ! $nonce || ! is_user_logged_in() || ! current_user_can( 'manage_options' ) ) {
			return false;
		}

		return false !== wp_verify_nonce( $nonce, self::PREVIEW_NONCE_ACTION );
	}

	/**
	 * Reads the widget ID of a preview request.
	 *
	 * @param string $flag The query arg that turns the preview on.
	 *
	 * @return string|null|false The widget ID, null if preview mode but no widget ID, false if not in preview mode.
	 */
	private static function getWidgetIdForPreviewFlag( $flag ) {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- only checks whether a preview is asked for, the nonce is verified in canPreviewWidgets() before anything is returned
		$preview = isset( $_GET[ $flag ] ) ? filter_var( sanitize_text_field( wp_unslash( $_GET[ $flag ] ) ), FILTER_VALIDATE_BOOLEAN ) : false;

		if ( ! $preview || ! self::canPreviewWidgets() ) {
			return false;
		}

		// Nonce verified in canPreviewWidgets().
		$widgetId = isset( $_GET['widgetId'] ) ? sanitize_key( wp_unslash( $_GET['widgetId'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended

		return $widgetId ? $widgetId : null;
	}

	/**
	 * Returns the widget ID if in preview mode, null if preview mode but no widget ID, false if not in preview mode
	 *
	 * @return string|null|false
	 */
	public static function getPreviewedWidgetId() {
		return self::getWidgetIdForPreviewFlag( 'siteleads-preview' );
	}

	/**
	 * Returns the widget ID if in live preview mode, null if preview mode but no widget ID, false if not in preview mode
	 *
	 * @return string|null|false
	 */
	public static function getLivePreviewedWidgetId() {
		return self::getWidgetIdForPreviewFlag( 'siteleads-live-preview' );
	}

	public static function isInsideBoundingBox( $bbox, $coordinates ) {

		try {
			if ( $bbox && $coordinates && is_array( $bbox ) && is_array( $coordinates ) && isset( $coordinates['lat'] ) && isset( $coordinates['long'] ) ) {
				list( $min_latitude, $max_latitude, $min_longitude, $max_longitude ) = $bbox;
				$lat  = $coordinates['lat'];
				$long = $coordinates['long'];

				return $lat >= $min_latitude && $lat <= $max_latitude && $long >= $min_longitude && $long <= $max_longitude;
			}
		} catch ( \Exception $e ) {
			return false;
		}

		return false;
	}

	public static function isBlogPage() {
		global $wp_query;
		$blogPageID    = intval( get_option( 'page_for_posts' ) );
		$currentPageID = isset( $wp_query->query_vars['page_id'] ) ? $wp_query->query_vars['page_id'] : false;
		if ( isset( $wp_query->queried_object_id ) && $currentPageID == false ) {
			$currentPageID = $wp_query->queried_object_id;
		}

		if ( $currentPageID == $blogPageID ) {
			return $blogPageID;
		}

		return false;
	}

	public static function getShopPageId() {
		if ( ! function_exists( 'wc_get_page_id' ) ) {
			return null;
		}
		$shopPageID = wc_get_page_id( 'shop' );

		return $shopPageID;
	}

	public static function normalizeTimezone( $timezone ) {
		if ( $timezone === 'website' ) {
			return wp_timezone();
		}

			return new \DateTimeZone( $timezone );
	}

	private static function convertTimeToSeconds( $time ) {
		$parts = explode( ':', $time );
		if ( count( $parts ) === 2 ) {
			$hours   = intval( $parts[0] );
			$minutes = intval( $parts[1] );

			return $hours * 3600 + $minutes * 60;
		}

		return false;
	}

	/**
	 * Check if a given timestamp is within a date+time range in a specific timezone.
	 *
	 * @param string $timezone "label#offsetHours" OR "website"
	 * @param string|null $startDate "YYYY-MM-DD"
	 * @param string|null $endDate "YYYY-MM-DD"
	 * @param string|null $startTime "HH:MM"
	 * @param string|null $endTime "HH:MM"
	 * @param int|null $timestamp UTC timestamp (defaults to now)
	 *
	 * @return bool
	 */
	public static function isBetweenDatesWithTimezone(
		$timezone,
		$startDate,
		$startTime,
		$endDate,
		$endTime
	) {
		if ( empty( $startDate ) || empty( $startTime ) ) {
			return true;
		}

		$tz      = self::normalizeTimezone( $timezone );
		$current = new \DateTime( 'now', $tz );

		$startDateTime = new \DateTime( $startDate . ' ' . $startTime, $tz );
		$endDateTime   = new \DateTime( ( $endDate ?? $startDate ) . ' ' . ( $endTime ?? $startTime ), $tz );

		return $current >= $startDateTime && $current < $endDateTime;
	}

	/**
	 * Check if the current time (based on timezone) is within a start–end range.
	 *
	 * @param string $timezone "Europe\Bucharest" or "website"
	 * @param string $startTime e.g. "09:00"
	 * @param string $endTime e.g. "17:00"
	 *
	 * @return bool
	 */
	public static function isTimeWithinRange( $timezone, $startTime, $endTime ) {

		$tz = self::normalizeTimezone( $timezone );
		$dt = new \DateTime( 'now', $tz );

		// get number of secconds since midnight in $dt's timezone
		$currentSeconds = (int) $dt->format( 'H' ) * 3600 + (int) $dt->format( 'i' ) * 60 + (int) $dt->format( 's' );

		$startTimeSeconds = self::convertTimeToSeconds( $startTime );
		$endTimeSeconds   = self::convertTimeToSeconds( $endTime );

		if ( $startTimeSeconds === false || $endTimeSeconds === false ) {
			return true; // if time format is invalid, ignore time targeting
		}

		return $currentSeconds >= $startTimeSeconds && $currentSeconds < $endTimeSeconds;
	}

	/**
	 * Get the day of the week for a given UTC timestamp and timezone.
	 *
	 * @param string $timezone "Europe\Bucharest" OR "website"
	 *
	 * @return string  Day of week in lowercase, e.g. "monday"
	 */
	public static function getDayOfWeekFromTimezone( $timezone = 'website' ) {
		$dt = new \DateTime( 'now', self::normalizeTimezone( $timezone ) );

		return strtolower( $dt->format( 'l' ) );
	}

	private static function compose_site_url( $path, $args = array() ) {
		$root_url = untrailingslashit( SITELEADS_WEBSITE_URL );
		$path     = ltrim( $path, '/' );

		$default_args = array(
			'utm_theme'            => get_template(),
			'utm_childtheme'       => get_stylesheet(),
			'utm_install_source'   => Flags::get( 'start_source', 'other' ),
			'utm_activated_on'     => Flags::get( 'activation_time', '' ),
			'utm_pro_activated_on' => Flags::get( 'pro_activation_time', '' ),
		);

		/**
		 * Query args of the links to the SiteLeads website (upgrade, pricing ...).
		 *
		 * @param array  $default_args Query args.
		 * @param string $path         The website path.
		 */
		$default_args = apply_filters( 'siteleads_website_url_args', $default_args, $path );

		$args = array_merge( $default_args, $args );

		$args = array_map( 'urlencode', $args );
		$args = array_filter( $args );

		return add_query_arg( $args, "{$root_url}/{$path}" );
	}

	public static function getWebsiteURL( $target = 'homepage' ) {

		$args = apply_filters(
			'siteleads_website_root_url_args',
			array()
		);

		switch ( $target ) {
			case 'upgrade':
				return self::compose_site_url( '/#pricing', $args );
			case 'documentation':
				return self::compose_site_url( '/docs', $args );
			case 'support':
			case 'contact':
				return self::compose_site_url( '/contact', $args );
				break;
			default:
				return self::compose_site_url( '/', $args );
		}
	}

	public static function convertStyleArrayToString( $arr ) {
		$vars = array();

		foreach ( $arr as $key => $value ) {
			if ( $value === null ) {
				continue;
			}
			$vars[] = "$key: $value";
		}

		return implode( ';', $vars );
	}

	public static function hex2rgb( $hex ) {
		$hex = str_replace( '#', '', $hex );

		if ( strlen( $hex ) == 3 ) {
			$r = hexdec( substr( $hex, 0, 1 ) . substr( $hex, 0, 1 ) );
			$g = hexdec( substr( $hex, 1, 1 ) . substr( $hex, 1, 1 ) );
			$b = hexdec( substr( $hex, 2, 1 ) . substr( $hex, 2, 1 ) );
		} else {
			$r = hexdec( substr( $hex, 0, 2 ) );
			$g = hexdec( substr( $hex, 2, 2 ) );
			$b = hexdec( substr( $hex, 4, 2 ) );
		}

		return array( $r, $g, $b );
	}

	public static function fontSettingsToStyle( $settings ) {
		if ( ! $settings || ! count( $settings ) ) {
			return '';
		}

		$raw_settings = array(
			'color'       => isset( $settings['color'] ) ? $settings['color'] : null,
			'font-family' => isset( $settings['family'] ) ? $settings['family'] : null,
			'font-weight' => isset( $settings['weight'] ) ? $settings['weight'] : null,
			'font-size'   => isset( $settings['size'] ) ? $settings['size'] . 'px' : null,
			'text-align'  => isset( $settings['align'] ) ? $settings['align'] : null,
		);

		$style = array_filter( $raw_settings );

		return Utils::convertStyleArrayToString( $style );
	}

}
