<?php

namespace SiteLeads\Features;

use SiteLeads\Core\Arr;
use SiteLeads\Features\Widgets\FCWidgets;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class FrontendWidgetLoadActions {

	public function __construct() {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- we just check for the presence of the parameter here, we don't use the value
		if ( isset( $_REQUEST['siteleads_load_widgets'] ) ) {
			add_action( 'wp_loaded', array( $this, 'disable_woocommerce_form_handlers' ), 0 );
			add_action( 'wp', array( $this, 'render_widgets' ), 10 );
		}
	}

	/**
	 * The widgets request is sent to the current page URL. WooCommerce handles actions like
	 * ?add-to-cart=ID on any request (wp_loaded), so it would repeat them for this request too.
	 */
	public function disable_woocommerce_form_handlers() {
		global $wp_filter;

		if ( ! class_exists( 'WC_Form_Handler' ) || empty( $wp_filter['wp_loaded'] ) ) {
			return;
		}

		foreach ( $wp_filter['wp_loaded']->callbacks as $priority => $callbacks ) {
			foreach ( $callbacks as $callback ) {
				$function = $callback['function'];
				if ( is_array( $function ) && is_string( $function[0] ) && 'WC_Form_Handler' === $function[0] ) {
					remove_action( 'wp_loaded', $function, $priority );
				}
			}
		}
	}

	/**
	 * The payload the widgets loader posts (assets/loader.js), decoded and reduced to the fields
	 * it has, each one sanitized.
	 *
	 * This is a public request made by every visitor's page (no nonce: full page caches would
	 * serve stale ones). It only reads which widgets to render for the visitor; unpublished
	 * widgets and preview settings need an authorized preview request (Utils::canPreviewWidgets()).
	 *
	 * @return array{widgets: string[], device: string, referrer: array{source: string, referrer: string}, timestamp: string}
	 */
	private function get_payload() {
		// phpcs:ignore WordPress.Security.NonceVerification.Missing, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- public read-only request (see above), the JSON is decoded and every field sanitized below
		$raw     = isset( $_POST['payload'] ) && is_string( $_POST['payload'] ) ? wp_unslash( $_POST['payload'] ) : '';
		$decoded = $raw ? json_decode( $raw, true ) : null;
		$decoded = is_array( $decoded ) ? $decoded : array();

		$widget_ids = array();
		if ( isset( $decoded['widgets'] ) && is_array( $decoded['widgets'] ) ) {
			foreach ( $decoded['widgets'] as $widget_id ) {
				if ( is_string( $widget_id ) && sanitize_key( $widget_id ) ) {
					$widget_ids[] = sanitize_key( $widget_id );
				}
			}
		}

		$device = isset( $decoded['device'] ) && is_string( $decoded['device'] ) ? sanitize_key( $decoded['device'] ) : 'desktop';
		$device = in_array( $device, array( 'mobile', 'desktop' ), true ) ? $device : 'desktop';

		$referrer = isset( $decoded['referrer'] ) && is_array( $decoded['referrer'] ) ? $decoded['referrer'] : array();
		$source   = isset( $referrer['source'] ) && is_string( $referrer['source'] ) ? sanitize_key( $referrer['source'] ) : 'server';
		$url      = isset( $referrer['referrer'] ) && is_string( $referrer['referrer'] ) ? esc_url_raw( $referrer['referrer'], array( 'http', 'https' ) ) : '';

		return array(
			'widgets'   => array_values( array_unique( $widget_ids ) ),
			'device'    => $device,
			'referrer'  => array(
				'source'   => in_array( $source, array( 'server', 'browser' ), true ) ? $source : 'server',
				'referrer' => $url,
			),
			'timestamp' => isset( $decoded['timestamp'] ) && is_string( $decoded['timestamp'] ) ? sanitize_text_field( $decoded['timestamp'] ) : '',
		);
	}

	public function render_widgets() {
		$payload    = $this->get_payload();
		$widget_ids = $payload['widgets'];
		$device     = $payload['device'];

		$is_preview             = FCWidgets::getInstance()->getWidgetInPreviewMode() ? true : false;
		$is_live_preview        = false;
		$live_preview_widget_id = FCWidgets::getInstance()->getWidgetInLivePreviewMode();

		if ( $live_preview_widget_id ) {
			$is_live_preview = true;
			$widget_ids[]    = $live_preview_widget_id;
		}

		$response = array(
			'is_preview'        => $is_preview,
			'is_live_preview'   => $is_live_preview,
			'track_event_nonce' => wp_create_nonce( 'siteleads_track_event' ),
			'widgets'           => array(),
			'styles'            => array(),
			'scripts'           => array(),
		);

		$widgets = FCWidgets::getInstance()->getWidgets( $widget_ids, $device );

		foreach ( $widgets as $widget ) {
			/** @var \SiteLeads\Features\Widgets\FCWidget $widget */
			$can_render = $widget->canRenderWidget( $payload, $is_preview || $is_live_preview );
			$content    = '';
			if ( $can_render ) {
				ob_start();
					$widget->printWidget();
				$content = ob_get_clean();
			}

			if ( $content ) {

				$props = $widget->getProp( '' );
				if ( ! $widget->hasActiveAgent() ) {
					$activeChannels          = Arr::get( $props, 'activeChannels', array() );
					$props['activeChannels'] = array_diff( $activeChannels, array( 'aiAgent' ) );
					Arr::set( $props, 'channels.aiAgent.enabled', false );
					Arr::set( $props, 'channels.aiAgent.chatbotData', null );
				}

				$widget_front_json                       = array(
					'content' => $content,
					'agentId' => $widget->hasActiveAgent() ? $widget->getWidgetId() : null,
					'name'    => $widget->getProp( 'name' ),
					'props'   => $props,
				);
				$widget_front_json                       = apply_filters( 'siteleads_frontend_widget_json', $widget_front_json, $widget );
				$response['widgets'][ $widget->getId() ] = $widget_front_json;
			}
		}

		// The fonts only matter to rendered widgets: nothing is loaded when none renders.
		if ( ! empty( $response['widgets'] ) ) {
			foreach ( FCWidgets::getLocalFontStylesheets() as $stylesheet ) {
				$response['styles'][] = array(
					'type'  => 'url',
					'value' => $stylesheet,
				);
			}
		}

		$fonts_url = empty( $response['widgets'] ) ? '' : FCWidgets::getInstance()->buildGoogleFontsURL();
		if ( $fonts_url ) {
			$response['styles'][] = array(
				'type'  => 'url',
				'value' => $fonts_url,
			);
		}

		foreach ( FCWidgets::get_widget_scripts() as $widget => $handle_scripts ) {

			if ( ! isset( $response['widgets'][ $widget ]['content'] ) ||
				empty( $response['widgets'][ $widget ]['content'] )
			) {
				continue;
			}

			foreach ( $handle_scripts as $script_src ) {

				$type = filter_var( $script_src, FILTER_VALIDATE_URL ) ? 'url' : 'config';

				$response['scripts'][] = array(
					'widget' => $widget,
					'type'   => $type,
					'value'  => $script_src,
				);
			}
		}

		wp_send_json_success( $response );
	}
}
