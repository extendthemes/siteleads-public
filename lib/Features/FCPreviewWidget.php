<?php

namespace SiteLeads\Features;

use SiteLeads\Constants;
use SiteLeads\Core\Singleton;
use SiteLeads\Utils;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class FCPreviewWidget {
	use Singleton;

	protected function __construct() {
		// Add ajax endpoints
		add_action( 'wp_ajax_siteleads_set_preview_data', array( $this, 'setPreviewData' ) );
		// add action to clean up preview data when post with type Constants::$siteLeadsDataPostType updates
		add_action( 'save_post_' . Constants::$siteLeadsDataPostType, array( __CLASS__, 'cleanupPreviewData' ) );
	}

	public function setPreviewData() {
		check_ajax_referer( 'events_nonce', 'security' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( 'Forbidden', 403 );
		}

		$parsed_settings = static::getPostedSettings();

		if ( ! is_array( $parsed_settings ) ) {
			delete_transient( 'siteleads_preview_data' );
			wp_send_json_error( 'Invalid JSON data' );
		}

		$settings = wp_json_encode( $parsed_settings, JSON_UNESCAPED_UNICODE );

		set_transient( 'siteleads_preview_data', $settings, 60 * 5 );
		wp_send_json_success( $settings );
	}

	/**
	 * The settings JSON the admin app posts in `data`, decoded and sanitized.
	 *
	 * @return array|null Null when nothing valid was posted.
	 */
	public static function getPostedSettings() {
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized, WordPress.Security.NonceVerification.Missing -- JSON, decoded and then sanitized by Utils::sanitizeSettingsData(); the nonce is verified by the callers
		$data = isset( $_POST['data'] ) && is_string( $_POST['data'] ) ? wp_unslash( $_POST['data'] ) : '';

		if ( '' === $data ) {
			return null;
		}

		$decoded = json_decode( $data, true );

		if ( json_last_error() !== JSON_ERROR_NONE || ! is_array( $decoded ) ) {
			return null;
		}

		return Utils::sanitizeSettingsData( $decoded );
	}


	public static function cleanupPreviewData() {
		delete_transient( 'siteleads_preview_data' );
	}
}
