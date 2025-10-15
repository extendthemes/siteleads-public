<?php

/**
 * Plugin Name: @@plugin-name@@
 * Description: SiteLeads
 * Author: ExtendThemes
 * Author URI: https://extendthemes.com
 * Version: @@buildversion@@
 * License: GPL3+
 * License URI: https://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain: siteleads
 * Requires PHP: 7.4
 * Requires at least: 6.4
 */


// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}



// skip loading free version if the Pro version is active
if ( ! function_exists( 'siteleads_is_free_and_pro_already_active' ) ) {

	function siteleads_is_free_and_pro_already_active( $base_path ) {
		$plugin_name = plugin_basename( $base_path );
		$is_free     = strpos( $plugin_name, 'pro' ) === false;

		$pro_builder_is_active = false;
		if ( $is_free ) {
			$active_plugins        = get_option( 'active_plugins' );
			$pro_builder_is_active = in_array( 'siteleads-pro/plugin.php', $active_plugins, true );
		}

		return $is_free && $pro_builder_is_active;
	}
}

if ( siteleads_is_free_and_pro_already_active( __FILE__ ) ) {
	return;
}


if ( defined( 'SITELEADS_VERSION' ) ) {
	return;
}


define( 'SITELEADS_VERSION', '@@buildversion@@' );
define( 'SITELEADS_BUILD_NUMBER', '@@buildnumber@@' );

define( 'SITELEADS_ROOT_URL', untrailingslashit( plugin_dir_url( __FILE__ ) ) );
define( 'SITELEADS_ENTRY_FILE', __FILE__ );
define( 'SITELEADS_ROOT_DIR', plugin_dir_path( __FILE__ ) );



if ( ! function_exists( 'siteleads_url' ) ) {
	function siteleads_url( $path = '' ) {
		return plugins_url( $path, __FILE__ );
	}
}

global $siteleads_autoloader;
$siteleads_autoloader = require_once __DIR__ . '/vendor/autoload.php';


SiteLeads\Bootstrap::load();
