<?php

namespace SiteLeads\Core;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class NotificationsManager {
	/**
	 * Remote notifications were removed ( December 2026 ).
	 * Sites that ran an earlier version still have the twice-daily fetch scheduled and the feed cached:
	 * clear both once, in wp-admin.
	 */
	public static function clearLeftovers() {
		if ( ! is_admin() || get_option( 'siteleads_remote_notifications_removed' ) ) {
			return;
		}

		wp_clear_scheduled_hook( NotificationsManager::class . '::init' );
		delete_transient( 'siteleads_remote_notifications' );
		delete_transient( 'siteleads_pro_remote_notifications' );
		update_option( 'siteleads_remote_notifications_removed', 1 );
	}
}
