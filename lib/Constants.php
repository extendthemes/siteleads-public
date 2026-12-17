<?php

namespace SiteLeads;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}


class Constants {

	static $siteLeadsDataPostType = 'siteleads-settings';

	static $channels = array(
		'phone',
		'whatsapp',
		'email',
		'messenger',
		'instagramDm',
		'instagramPage',
		'wechat',
		'snapchat',
		'discord',
		'telegram',
		'sms',
		'tiktok',
		'x',
		'maps',
	);

	/**
	 * The contact channels a widget can show. The PRO plugin adds the AI Assistant ( aiAgent ).
	 *
	 * @return string[]
	 */
	public static function getChannels() {
		$channels = apply_filters( 'siteleads_channels', static::$channels );

		return is_array( $channels ) ? array_values( array_unique( $channels ) ) : static::$channels;
	}
}
