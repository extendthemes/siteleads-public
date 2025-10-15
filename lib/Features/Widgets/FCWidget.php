<?php

namespace SiteLeads\Features\Widgets;

use SiteLeads\Core\DataHelper;
use SiteLeads\Utils;

const PREVIEW_MODE_ENABLED  = 2;
const PREVIEW_MODE_ERROR    = 1;
const PREVIEW_MODE_DISABLED = 0;

class FCWidget extends DataHelper {

	protected $settingPath         = 'widgets';
	protected $displayableChannels = 0;
	protected $device              = 'desktop';
	protected $isPreview           = false;

	public function __construct( $settingPath ) {
		parent::__construct( $settingPath );

	}

	public function getIsEnabled() {
		$previewMode = $this->isPreviewMode();
		if ( $previewMode === PREVIEW_MODE_ENABLED ) {
			return true;
		} elseif ( $previewMode === PREVIEW_MODE_ERROR ) {
			return false;
		}

		if ( ! $this->getProp( 'isEnabled' ) ) {
			return false;
		}
		if ( empty( $this->getProp( 'activeChannels', array() ) ) ) {
			return false;
		}

		return true;
	}

	public function isPreviewMode() {
		if ( \is_user_logged_in() && current_user_can( 'administrator' ) ) {

			$widgetId = Utils::getPreviewedWidgetId();

			if ( $widgetId === false ) {
				return PREVIEW_MODE_DISABLED;
			}
			if ( $widgetId === $this->settingPath ) {
				$this->isPreview = true;
				return PREVIEW_MODE_ENABLED;
			} else {
				return PREVIEW_MODE_ERROR;
			}
		}

		return PREVIEW_MODE_DISABLED;
	}


	public function printWidget() {
		$this->updateDeviceType();

		$is_single_channel = count( $this->getProp( 'channelsOrder', array() ) ) === 1;

		?>
		<div class="<?php echo esc_attr( $this->getWidgetClasses() ); ?>"
			<?php $this->printDataAttrs(); ?>
		>
			<div
				class='floating-container-widget__channels <?php echo $is_single_channel ? '--single-channel' : ''; ?>'
				style="grid-template-columns: repeat(1fr);">
				<?php $this->printWidgetChannels(); ?>
			</div>
			<?php $this->printSiteLeadsButton(); ?>
		</div>
		<?php

	}

	private function updateDeviceType() {
		$userAgent = isset( $_SERVER['HTTP_USER_AGENT'] ) ? sanitize_text_field( wp_unslash( $_SERVER['HTTP_USER_AGENT'] ) ) : '';
		if ( preg_match( '/mobile/i', $userAgent ) ) {
			$this->device = 'mobile';
		}
	}

	public function getWidgetClasses() {
		$classes = array( 'floating-container-widget' );

		$previewMode = $this->isPreviewMode();
		if ( $previewMode === PREVIEW_MODE_ENABLED ) {
			$classes[] = '--preview-mode';
		}

		$defaultState = $this->getProp( 'defaultState' );
		if ( $defaultState === 'expanded' ) {
			$classes[] = '--expanded-list';
		}

		$initialDelay = $this->getInitialDelay();
		if ( $initialDelay ) {
			$classes[] = '--hidden-by-delay';
		}

		$size = $this->getProp( 'size', 'medium' );
		if ( $size ) {
			$classes[] = "--{$size}-size";
		}

		return join( ' ', $classes );
	}

	public function printDataAttrs() {

		$hideAfterFirstClick = $this->getProp( 'cta.showOptions' ) === 'hide-after-first-click';
		$initialDelay        = $this->getProp( 'trigger.initialDelay' );

		$dataAttrs = array(
			'data-widget-id' => $this->settingPath,
		);

		if ( $hideAfterFirstClick ) {
			$dataAttrs['data-hide-after-first-click'] = 'true';
		}
		if ( isset( $initialDelay['enabled'] ) && $initialDelay['enabled'] && isset( $initialDelay['seconds'] ) ) {
			$seconds                         = intval( $initialDelay['seconds'] );
			$dataAttrs['data-initial-delay'] = $seconds;
		}

		foreach ( $dataAttrs as $key => $value ) {
			echo sprintf( ' %s="%s" ', esc_attr( $key ), esc_attr( $value ) );
		}
	}

	public function getInitialDelay() {
		$initialDelay = $this->getProp( 'trigger.initialDelay' );
		if ( isset( $initialDelay['enabled'] ) && $initialDelay['enabled'] && isset( $initialDelay['seconds'] ) ) {
			return intval( $initialDelay['seconds'] );
		}

		return 0;
	}

	public function printWidgetChannels() {
		$channelsOrder = array_reverse( $this->getProp( 'channelsOrder', array() ) );

		foreach ( $channelsOrder as $channel ) {
			switch ( $channel ) {
				case 'whatsapp':
					$this->printWhatsAppChannel();
					break;
				case 'phone':
					$this->printPhoneChannel();
					break;
				case 'email':
					$this->printEmailChannel();
					break;
				case 'messenger':
					$this->printMessengerChannel();
					break;
				case 'instagramDm':
					$this->printInstagramDmChannel();
					break;
				case 'instagramPage':
					$this->printInstagramPageChannel();
					break;
				case 'wechat':
					$this->printWechatChannel();
					break;
				case 'snapchat':
					$this->printSnapchatChannel();
					break;
				case 'discord':
					$this->printDiscordChannel();
					break;
				case 'telegram':
					$this->printTelegramChannel();
					break;
				case 'sms':
					$this->printSMSChannel();
					break;
				case 'tiktok':
					$this->printTiktokChannel();
					break;
				case 'x':
					$this->printXChannel();
					break;
				case 'maps':
					$this->printGoogleMapsChannel();
					break;

			}
		}

	}

	public function shouldShowChannel( $channelName ) {
		if ( ! $channelName ) {
			return false;
		}

		$showOn = $this->getProp( "channels.{$channelName}.showOn", 'all' );
		if ( $this->device !== $showOn && $showOn !== 'all' ) {
			return false;
		}

		return true;
	}

	public function printWhatsAppChannel() {
		$name = 'whatsapp';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$number = $this->getProp( "channels.{$name}.number" );
		$code   = $this->getProp( "channels.{$name}.code" );
		$text   = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $number ) || empty( $code ) ) {
			return;
		}

		$bgColor = $this->getProp( 'channels.whatsapp.backgroundColor' );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://wa.me/' . esc_attr( $code . $number ); ?>" rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__whatsapp" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'whatsapp.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php

	}

	public function printPhoneChannel() {
		$name = 'phone';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$phone = $this->getProp( "channels.{$name}.number" );
		$code  = $this->getProp( "channels.{$name}.code" );
		$text  = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $phone ) || empty( $code ) ) {
			return;
		}

		$bgColor = $this->getProp( 'channels.phone.backgroundColor' );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'tel:' . esc_attr( $code . $phone ); ?>" rel="nofollow noopener"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   class="siteleads-widget siteleads-widget__phone">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'phone.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>

		<?php

	}

	public function printEmailChannel() {
		$name = 'email';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$email = $this->getProp( "channels.{$name}.to" );
		$text  = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $email ) ) {
			return;
		}

		$bgColor = $this->getProp( 'channels.email.backgroundColor' );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'mailto:' . esc_attr( $email ); ?>" rel="nofollow noopener"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   class="siteleads-widget siteleads-widget__email">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'email.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php

	}

	public function printMessengerChannel() {
		$name = 'messenger';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$username = $this->getProp( "channels.{$name}.username" );
		$text     = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $username ) ) {
			return;
		}

		$bgColor = $this->getProp( 'channels.messenger.backgroundColor' );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://m.me/' . esc_attr( $username ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>" rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__messenger">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'messenger.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php

	}

	public function printInstagramDmChannel() {
		$name = 'instagramDm';

		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$username = $this->getProp( "channels.{$name}.username" );
		$text     = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $username ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://ig.me/m/' . esc_attr( $username ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>" rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__instagramDm">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'instagramDm.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php
	}

	public function printInstagramPageChannel() {
		$name = 'instagramPage';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$page = $this->getProp( "channels.{$name}.page" );
		$text = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $page ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://www.instagram.com/' . esc_attr( $page ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__instagramPage">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'instagramPage.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php
	}

	public function printWechatChannel() {
		$name = 'wechat';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$username = $this->getProp( "channels.{$name}.username" );
		$text     = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $username ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<div class="siteleads-widget siteleads-widget__wechat --has-label">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'wechat.svg' ) ); ?></span>
				<span class="siteleads-widget__label">WeChat: <?php echo esc_attr( $username ); ?></span>
			</div>
		</div>
		<?php
	}

	public function printSnapchatChannel() {
		if ( ! $this->shouldShowChannel( 'snapchat' ) ) {
			return;
		}

		$name   = 'snapchat';
		$userId = $this->getProp( "channels.{$name}.userid" );
		$text   = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $userId ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://www.snapchat.com/add/' . esc_attr( $userId ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__snapchat">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'snapchat.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php
	}

	public function printDiscordChannel() {
		$name = 'discord';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$inviteCode = $this->getProp( "channels.{$name}.inviteCode" );
		$text       = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $inviteCode ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://discord.gg/' . esc_attr( $inviteCode ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__discord">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'discord.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
				<?php /*echo esc_html( $email ); */ ?>
			</a>
		</div>
		<?php
	}

	public function printTelegramChannel() {
		$name = 'telegram';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$username = $this->getProp( "channels.{$name}.username" );
		$text     = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $username ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://t.me/' . esc_attr( $username ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__telegram">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'telegram.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php
	}

	public function printSMSChannel() {
		$name = 'sms';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$number = $this->getProp( "channels.{$name}.number" );
		$code   = $this->getProp( "channels.{$name}.code" );
		$text   = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $number ) || empty( $code ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'sms:' . esc_attr( $code . $number ); ?>" rel="nofollow noopener"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   class="siteleads-widget siteleads-widget__sms">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'sms.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>

		<?php
	}

	public function printTiktokChannel() {
		$name = 'tiktok';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$username = $this->getProp( "channels.{$name}.username" );
		$text     = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $username ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://www.tiktok.com/@' . esc_attr( $username ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__tiktok">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'tiktok.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php
	}

	public function printXChannel() {
		$name = 'x';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$username = $this->getProp( "channels.{$name}.username" );
		$text     = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $username ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://x.com/' . esc_attr( $username ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__x">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'x.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php
	}

	public function printGoogleMapsChannel() {
		$name = 'maps';
		if ( ! $this->shouldShowChannel( $name ) ) {
			return;
		}

		$location = $this->getProp( "channels.{$name}.location" );
		$text     = $this->getProp( "channels.{$name}.textOnHover" );
		if ( empty( $location ) ) {
			return;
		}

		$bgColor = $this->getProp( "channels.{$name}.backgroundColor" );
		$this->displayableChannels ++;

		?>
		<div class="siteleads-widget__inner">
			<a href="<?php echo 'https://www.google.com/maps?q=' . esc_attr( $location ); ?>" target="_blank"
			   data-channel="<?php echo esc_attr( $name ); ?>"
			   rel="nofollow noopener"
			   class="siteleads-widget siteleads-widget__google-maps">
				<span class="siteleads-widget__icon"
					  style="color: <?php echo esc_attr( $bgColor ); ?>"><?php echo wp_kses_post( Utils::getIconAsset( 'maps.svg' ) ); ?></span>
				<span class="siteleads-widget__label"><?php echo esc_html( $text ); ?></span>
			</a>
		</div>
		<?php
	}



	public function printSiteLeadsButton() {
		$defaultState = $this->getProp( 'defaultState' );
		if ( $defaultState === 'expanded' ) {
			return;
		}

		$color        = $this->getStyle(
			'color',
			'blue',
			array(
				'styledComponent' => 'icon',
			)
		);
		$type         = $this->getStyle( 'type', null, array( 'styledComponent' => 'icon' ) );
		$borderRadius = '100%';

		$ctaTextColor = $this->getProp( 'cta.textColor' );
		$ctaBgColor   = $this->getProp( 'cta.backgroundColor' );

		$labelClasses = array( 'fc-button-label' );
		$ctaEnabled   = $this->getProp( 'cta.enabled' );
		$textFormat   = $this->getProp( 'cta.text.format' );
		if ( $ctaEnabled && $textFormat ) {
			foreach ( $textFormat as $value ) {
				$labelClasses[] = "siteleads-{$value}-text";
			}
		}

		if ( $this->displayableChannels > 1 ) {
			?>
			<button class="siteleads-button">
			<span class="fc-button-icon fc-close-icon">
				<?php echo wp_kses_post( Utils::getIconAsset( 'close.svg' ) ); ?>
			</span>
				<span class="fc-button-icon fc-open-icon"
					  style="color: <?php echo esc_attr( $color ); ?>; background-color: <?php echo( $type !== 'custom' ? esc_attr( $color ) : 'transparent' ); ?>; border-radius: <?php echo esc_attr( $borderRadius ); ?>">
				<?php $this->printWidgetSvgIcon(); ?>
			</span>
			</button>
			<?php
		}
		?>
		<?php
		if ( $ctaEnabled ) {
			?>
			<span class="<?php echo esc_attr( implode( ' ', $labelClasses ) ); ?>"
				  style="color: <?php echo esc_attr( $ctaTextColor ); ?>; background-color: <?php echo esc_attr( $ctaBgColor ); ?>; border-color: <?php echo esc_attr( $ctaTextColor ); ?>;"
			>
				<?php echo esc_html( $this->getProp( 'cta.text.value' ) ); ?>
			</span>
			<?php
		}
		?>
		<?php
	}

	public function printWidgetSvgIcon() {
		$type = $this->getStyle( 'type', null, array( 'styledComponent' => 'icon' ) );

		$svg = Utils::getIconAsset( $type . '.svg' );

		echo wp_kses_post( $svg );
	}

}
