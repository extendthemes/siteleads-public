<?php

namespace SiteLeads\Features\Widgets;

use SiteLeads\Constants;
use SiteLeads\Core\Arr;
use SiteLeads\Core\DataHelper;
use SiteLeads\Core\LodashBasic;
use SiteLeads\Features\Greetings\GreetingRenderer as GreetingsRenderer;
use SiteLeads\Features\Widgets\Channels\Channel;
use SiteLeads\Utils;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const PREVIEW_MODE_ENABLED  = 2;
const PREVIEW_MODE_ERROR    = 1;
const PREVIEW_MODE_DISABLED = 0;

class FCWidget extends DataHelper {

	public $settingPath   = 'widgets';
	public $channels      = array();
	public $device        = 'desktop';
	public $isPreview     = false;
	public $isLivePreview = false;

	public function __construct( $settingPath, $device = 'desktop' ) {
		parent::__construct( $settingPath );

		$this->device = $device;

		$this->initWidgetChannels();
	}

	public function getId() {
		return $this->settingPath;
	}

	public function enqueue_google_font() {
		// Loop through channels and enqueue used custom fonts on Contact Settings
		$this->enqueueFontsUsedByContacts();

		$this->enqueueDesktopChatViewFonts();
	}

	public function getIsEnabled() {

		$previewMode        = $this->isPreviewMode();
		$livePreviewMode    = $this->isLivePreviewMode();
		$letIsWidgetPreview = false;

		if ( $previewMode === PREVIEW_MODE_ENABLED || $livePreviewMode === PREVIEW_MODE_ENABLED ) {
			$letIsWidgetPreview = true;
		}

		if ( ! $letIsWidgetPreview && ! $this->getProp( 'isEnabled' ) ) {
			return false;
		}
		if ( empty( $this->getProp( 'activeChannels', array() ) ) ) {
			return false;
		}

		return true;
	}

	/**
	 * Utils::getPreviewedWidgetId() only returns an ID for authorized preview requests
	 * (preview nonce + manage_options), so a public request is never in preview mode.
	 */
	public function isPreviewMode() {
		$widgetId = Utils::getPreviewedWidgetId();

		if ( $widgetId === false ) {
			return PREVIEW_MODE_DISABLED;
		}

		if ( $widgetId === $this->settingPath ) {
			$this->isPreview = true;

			return PREVIEW_MODE_ENABLED;
		}

		return PREVIEW_MODE_ERROR;
	}

	/**
	 * See isPreviewMode(): the same authorization applies to the live preview.
	 */
	public function isLivePreviewMode() {
		$widgetId = Utils::getLivePreviewedWidgetId();

		if ( $widgetId === false ) {
			return PREVIEW_MODE_DISABLED;
		}

		if ( $widgetId === $this->settingPath ) {
			$this->isLivePreview = true;

			return PREVIEW_MODE_ENABLED;
		}

		return PREVIEW_MODE_ERROR;
	}

	public function canRenderWidget( $payload = null, $previewing = false ) {
		$enabled = $previewing || $this->getProp( 'isEnabled', false );
		if ( ! $enabled ) {
			return false;
		}

		//always show widget in preview mode
		if ( $this->isPreview || $this->isLivePreview ) {
			return true;
		}

		$showOnDevices = $this->getProp( 'showOn', array() );
		$showOnDevices = in_array( $this->device, $showOnDevices ? $showOnDevices : array(), true );

		$showWidget = apply_filters( 'siteleads_can_render_widget', $showOnDevices, $this, $payload );

		return $showWidget;
	}

	public function printPlaceholder() {

		$shouldPrintPlaceholder = apply_filters( 'siteleads_can_print_placeholder', true, $this );

		if ( ! $this->isPreview && ! $this->isLivePreview && ! $shouldPrintPlaceholder ) {
			return;
		}

		printf( '<div style="display:none!important" data-siteleads-widget-placeholders="%s"></div>', esc_attr( $this->settingPath ) );
	}

	public function printWidget() {

		?>
		<div class="<?php echo esc_attr( $this->printWidgetClasses() ); ?>" <?php $this->printDataAttrs(); ?>>

			<?php $this->printGreeting(); ?>

			<?php $this->renderChannelsByView(); ?>

			<?php $this->printSiteLeadsButton(); ?>

			<?php
			/**
			 * Prints extra widget content, after the widget's channels and button.
			 *
			 * @param FCWidget $widget The widget.
			 */
			do_action( 'siteleads_widget_print_content_end', $this );
			?>

		</div>
		<?php

		$this->enqueue_google_font();

		/**
		 * Enqueue the fonts / scripts the widget's extra content needs.
		 *
		 * @param FCWidget $widget The widget.
		 */
		do_action( 'siteleads_widget_enqueue_assets', $this );
	}

	public function printGreeting() {
		$greeting_data = $this->getProp(
			'greeting',
			array(
				'enabled' => false,
			)
		);

		if ( ! isset( $greeting_data ) || ! $greeting_data['enabled'] ) {
			return;
		}
		GreetingsRenderer::render( $greeting_data, $this );
	}

	public function convertStyleArrayToString( $arr ) {
		$vars = array();

		foreach ( $arr as $key => $value ) {
			$vars[] = "$key: $value";
		}

		return implode( ';', $vars );
	}

	public function printWidgetClasses() {
		$classes = array( 'siteleads-widget' );

		$position = $this->getStyle( 'position', null, array( 'styledComponent' => 'icon' ) );
		if ( $position ) {
			$classes[] = "--siteleads-root-alignment-{$position}";
		}

		$previewMode = $this->isPreviewMode();
		if ( $previewMode === PREVIEW_MODE_ENABLED ) {
			$classes[] = '--preview-mode';
		}

		$defaultState = $this->getProp( 'defaultState' );
		if ( $defaultState === 'expanded' ) {
			$classes[] = '--expanded-list';
		}

		$popupView = $this->getProp( 'popupView' );
		switch ( $popupView[ $this->device ] ) {
			case 'chat':
				$classes[] = '--horizontal --sl-chat-view';
				break;
			case 'simple':
				$classes[] = '--sl-simple-view';
				break;
			case 'channels-bar':
				$classes[] = '--sl-channels-bar-view';
				break;
			case 'cta-bar':
				$classes[] = '--sl-cta-bar-view';
				break;
			case 'same-as-desktop':
				switch ( $popupView['desktop'] ) {
					case 'chat':
						$classes[] = '--horizontal --sl-chat-view';
						break;
					case 'simple':
						$classes[] = '--sl-simple-view';
						break;
				}
				break;
		}

		$size = $this->getProp( 'size', 'medium' );
		if ( $size ) {
			$classes[] = "--{$size}-size";
		}

		// Is trying Agent
		$isTryingAgent             = $this->getProp( 'isTryingAgent', false );
		$isTryingAgentWithChannels = $this->getProp( 'isTryingAgentWithChannels', false );
		if ( $isTryingAgent && ! $isTryingAgentWithChannels ) {
			$classes[] = '--is-trying-agent --agent-only';
		}

		// Animation classes
		$attentionEffect = $this->getProp( 'attentionEffect' );
		// Attention effect only on desktop, mobile device animations are not wanted
		if ( $attentionEffect && $attentionEffect !== 'none' && $this->device === 'desktop' ) {
			$classes[] = "siteleads-animation__{$attentionEffect}";
		}

		// Pending messages
		$pendingMessages = $this->getProp( 'pendingMessages', false );
		if ( $pendingMessages ) {
			$classes[] = '--has-pending-messages';
		}

		return join( ' ', $classes );
	}

	public function getWidgetId() {
		return $this->getProp( 'channels.aiAgent.chatbotData.id', null );
	}

	/**
	 * Whether the widget has an AI Assistant to show. The AI Assistant is a PRO feature: the free
	 * plugin never has one.
	 *
	 * @return bool
	 */
	public function hasActiveAgent() {
		return (bool) apply_filters( 'siteleads_widget_has_active_agent', false, $this );
	}

	public function printDataAttrs() {
		$dataAttrs = array(
			'data-widget-id'  => $this->settingPath,
			'data-init-state' => 'true',
		);

		$hideAfterFirstClick = $this->getProp( 'cta.showOptions' ) === 'hide-after-first-click';
		$initialDelay        = $this->getProp( 'trigger.initialDelay' );
		$onScroll            = $this->getProp( 'trigger.onScroll', array() );
		$popupView           = $this->getProp( 'popupView' );
		$hasAgent            = $this->hasActiveAgent() ? 'true' : 'false';
		$customTitle         = $this->getProp( 'customPageTitle.enabled', false ) ?
			$this->getProp( 'customPageTitle.title', '' ) : '';

		$viewValue = $popupView[ $this->device ];
		if ( $this->device === 'mobile' && $viewValue === 'same-as-desktop' ) {
			$viewValue = $popupView['desktop'];
		}
		$dataAttrs['data-view']      = $viewValue;
		$dataAttrs['data-device']    = $this->device;
		$dataAttrs['data-has-agent'] = $hasAgent;

		if ( $customTitle && $this->device === 'desktop' ) {
			$dataAttrs['data-custom-title'] = $customTitle;
		}

		if ( ! $this->isPreview ) {
			if ( $hideAfterFirstClick ) {
				$dataAttrs['data-hide-after-first-click'] = $hideAfterFirstClick;
			}
			if ( isset( $initialDelay['enabled'] ) && $initialDelay['enabled'] && isset( $initialDelay['seconds'] ) ) {
				$dataAttrs['data-initial-delay'] = (int) $initialDelay['seconds'];
			}

			if ( isset( $onScroll['enabled'] ) && $onScroll['enabled'] && isset( $onScroll['percent'] ) && intVal( $onScroll['percent'] ) > 0 ) {
				$dataAttrs['data-display-on-scroll'] = (int) $onScroll['percent'];
			}
		}

		$styles = array(
			'--sl-full-fab-size'    => sprintf(
				'calc(var(--sl-base-fab-size) + %dpx * 2 )',
				$this->getStyle( 'borderWidth', 0, array( 'styledComponent' => 'icon' ) )
			),
			'--sl-fab-border-width' => $this->getStyle( 'borderWidth', 0, array( 'styledComponent' => 'icon' ) ) . 'px',
		);

		$dataAttrs['style'] = $this->convertStyleArrayToString( $styles );

		Utils::printHtmlAttributes( $dataAttrs );
	}

	public function getInitialDelay() {
		$initialDelay = $this->getProp( 'trigger.initialDelay' );
		if ( isset( $initialDelay['enabled'] ) && $initialDelay['enabled'] && isset( $initialDelay['seconds'] ) ) {
			return intval( $initialDelay['seconds'] );
		}

		return 0;
	}

	public function initWidgetChannels() {
		$activeChannels = $this->getProp( 'activeChannels', array() );
		$channelsOrder  = array_reverse( $this->getProp( 'channelsOrder', array() ) );
		$channels       = array(); // array of Channel class

		foreach ( $channelsOrder as $channelSlug ) {
			if ( ! in_array( $channelSlug, $activeChannels ) ) {
				continue;
			}

			// Only the channels the plugin knows: the slug names the channel's icon file and settings.
			if ( ! in_array( $channelSlug, Constants::getChannels(), true ) ) {
				continue;
			}

			$channel = new Channel(
				$this,
				$this->settingPath,
				$channelSlug,
				$this->settingPath,
				$this->device,
				$this->isPreview
			);

			$canRenderChannel = $channel->canRenderChannel();

			if ( $canRenderChannel ) {
				$channels[ $channelSlug ] = $channel;
			}
		}

		$this->channels = $channels;
	}

	public function renderChannelsByView() {

		$popupView = $this->getProp( 'popupView' );

		switch ( $popupView[ $this->device ] ) {
			//desktop cases
			case 'simple':
				$this->renderSimpleView();
				break;
			case 'chat':
				$isTryingAgent             = $this->getProp( 'isTryingAgent' );
				$isTryingAgentWithChannels = $this->getProp( 'isTryingAgentWithChannels' );
				//if only one channel exists no matter what channel is we should show it as simple view
				if (
					( $isTryingAgent && ! $isTryingAgentWithChannels )
					|| ( count( $this->channels ) === 1 )
				) {
					// Show simple view if only one channel exists or only AI assistant is enabled
					$this->renderSimpleView();
				} else {
					$this->renderChatView();
				}

				break;
			//mobile cases
			case 'same-as-desktop':
				$this->renderSameAsDesktopView();
				break;
			case 'channels-bar':
				// $this->renderChannelsBarView();
				do_action( 'siteleads_render_channels_bar_view', $this );
				break;
			case 'cta-bar':
				// $this->renderCtaBarView();
				do_action( 'siteleads_render_cta_bar_view', $this );
				break;
		}
	}

	public function renderSimpleView() {

		$style[] = 'grid-template-columns: 1fr';
		$classes = 'siteleads-widget__channels';

		if ( count( $this->channels ) === 1 ) {
			$classes .= ' siteleads-init-animation';

			$first_channel = array_values( $this->channels )[0];

			$boxShadow = $this->getStyle( 'boxShadow', '0', array( 'styledComponent' => 'icon' ) );
			$style[]   = sprintf( '--desktop-widget-color: %s', $first_channel->getChannelProp( 'backgroundColor' ) );
			$style[]   = sprintf( 'box-shadow: var(--sl-shadow-%s);border-radius:100%%', esc_attr( $boxShadow ) );

		}

		$style = implode( ';', $style );

		?>
		<div class='<?php echo esc_attr( $classes ); ?>' style="<?php echo esc_attr( $style ); ?>">
			<?php

			foreach ( $this->channels as $channel ) {
				$channel->render();
			}
			?>
		</div>

		<?php
		foreach ( $this->channels as $channel ) {
			$channel->renderContactLauncher();
		}
		?>

		<?php
	}

	public function renderChatView() {

		$channelsOrder = $this->getProp( 'channelsOrder', array() ); // no need for array_reverse
		$bgColor       = $this->getStyle( 'background', null, array( 'styledComponent' => 'icon' ) );
		$popupView     = $this->getProp( 'popupView' );

		$isMobile              = $this->device === 'mobile';
		$isMobileSameAsDesktop = $isMobile && $popupView['mobile'] === 'same-as-desktop';
		$isDesktopChatView     = $popupView['desktop'] === 'chat';

		$isChatview          = $isMobile ? $isMobileSameAsDesktop && $isDesktopChatView : $isDesktopChatView;
		$isChatViewWithAgent = $isChatview && $this->hasActiveAgent();

		$chatHeaderMessage  = $this->getProp( 'chatView.headerMessage' );
		$chatWelcomeMessage = $this->getProp( 'chatView.welcomeMessage' );

		$headerStyle  = Utils::fontSettingsToStyle( isset( $chatHeaderMessage['fontSettings'] ) ? $chatHeaderMessage['fontSettings'] : array() );
		$welcomeStyle = Utils::fontSettingsToStyle( isset( $chatWelcomeMessage['fontSettings'] ) ? $chatWelcomeMessage['fontSettings'] : array() );
		$headerColor  = Arr::get( $chatHeaderMessage, 'fontSettings.color', '#000' );

		if ( $isMobile ) {
			// on mobile render only max 5 channels in chat view
			$channelsOrder = array_slice( $channelsOrder, 0, 5 );
		}

		$boxShadow   = $this->getStyle( 'boxShadow', '0', array( 'styledComponent' => 'icon' ) );
		$shadowLevel = max( 1, (int) $boxShadow );

		// Do not render channel launcher if AI assistant is enabled and chat view is selected
		if ( ! $isChatViewWithAgent ) {
			?>
			<div class="siteleads-channel-launcher sl-shadow-<?php echo esc_attr( $shadowLevel ); ?>">
				<div class="siteleads-channel-launcher__content">
					<div class="siteleads-channel-launcher__content__header"
						style="--sl-header-bg: <?php echo esc_attr( $bgColor ); ?>">
						<span style="<?php echo esc_attr( $headerStyle ); ?>">
							<?php echo esc_html( isset( $chatHeaderMessage['value'] ) ? $chatHeaderMessage['value'] : '' ); ?>
						</span>
						<div class="siteleads-channel-launcher__content__header__close"
							role="button"
							aria-label="<?php echo esc_attr__( 'Close', 'siteleads' ); ?>"
							tabindex="0"
							style="--sl-icon-color: <?php echo esc_attr( $headerColor ); ?>"
						>
							<?php Utils::printIconAsset( 'close.svg' ); ?>
						</div>
					</div>
					<div class="siteleads-channel-launcher__content__body">
						<div class="siteleads-channel-launcher__channels-carousel" data-current="0"
							data-items-per-page="5">
							<div class="siteleads-channel-launcher__description">
								<span style="<?php echo esc_attr( $welcomeStyle ); ?>">
									<?php echo esc_html( isset( $chatWelcomeMessage['value'] ) ? $chatWelcomeMessage['value'] : '' ); ?>
								</span>
							</div>

							<div class="siteleads-channel-launcher__channels-wrapper">
								<div class="siteleads-channel-launcher__channels">
									<?php
									foreach ( array_reverse( $this->channels ) as $channel ) {
										$channel->render();
									}
									?>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<?php
		}

		foreach ( $this->channels as $channel ) {
			$channel->renderContactLauncher();
		}
	}

	public function renderSameAsDesktopView() {
		$popupView   = $this->getProp( 'popupView' );
		$desktopView = $popupView['desktop'];

		switch ( $desktopView ) {
			case 'simple':
				$this->renderSimpleView();
				break;
			case 'chat':
				$isTryingAgent             = $this->getProp( 'isTryingAgent' );
				$isTryingAgentWithChannels = $this->getProp( 'isTryingAgentWithChannels' );

				//if only one channel exists no matter what channel is we should show it as simple view
				if (
					( $isTryingAgent && ! $isTryingAgentWithChannels )
					|| ( count( $this->channels ) === 1 )
				) {
					// Show simple view if only one channel exists or only AI assistant is enabled
					$this->renderSimpleView();
				} else {
					$this->renderChatView();
				}

				break;
		}
	}

	public function renderChannelsBarView() {
		// Deprecated, use action hook 'siteleads_render_channels_bar_view' instead.
	}

	public function renderCtaBarView() {
		// Deprecated, use action hook 'siteleads_render_cta_bar_view' instead.
	}

	public function shouldShowChannel( $channelName ) {
		if ( $this->isPreview ) {
			return true;
		}

		if ( ! $channelName ) {
			return false;
		}

		$showOn = $this->getProp( "channels.{$channelName}.showOn", array( 'desktop', 'mobile' ) );
		if ( ! count( $showOn ) || ! in_array( $this->device, $showOn ) ) {
			return false;
		}

		return true;
	}

	// public function shouldDontShowOnPage() {
	//  $rules = $this->getProp( 'showOnPages.rules.dontShowOn', array() );

	//  if ( count( $rules ) === 0 ) {
	//      return false;
	//  }

	//  global $post;
	//  $page_link = rtrim( get_permalink( $post->ID ), '/' );

	//  $ruleName  = array_keys( $rules )[0];
	//  $ruleValue = $rules[ $ruleName ];

	//  switch ( $ruleName ) {
	//      case 'homepage':
	//          if ( is_front_page() ) {
	//              return true;
	//          }
	//          break;
	//      case 'linkContain':
	//          if ( strpos( $page_link, $ruleValue ) !== false ) {
	//              return true;
	//          }
	//          break;
	//      case 'specificLink':
	//          $full_link = home_url( $ruleValue );
	//          if ( $page_link === $ruleValue || $page_link === $full_link ) {
	//              return true;
	//          }
	//          break;
	//      case 'linksStartWith':
	//          if ( strpos( $page_link, $ruleValue ) === 0 ) {
	//              return true;
	//          }
	//          break;
	//      case 'linksEndWith':
	//          if ( strpos( $page_link, $ruleValue ) === strlen( $page_link ) - strlen( $ruleValue ) ) {
	//              return true;

	//          }
	//          break;
	//      case 'wp_pages':
	//          if ( is_page() ) {
	//              return true;
	//          }
	//          break;
	//      case 'wp_posts':
	//          if ( is_single() ) {
	//              return true;
	//          }
	//          break;
	//      case 'wp_categories':
	//          if ( is_category() ) {
	//              return true;
	//          }
	//          break;
	//      case 'wp_tags':
	//          if ( is_tag() ) {
	//              return true;
	//          }
	//          break;
	//  }

	//  return false;
	// }

	// TODO: implement this function
	public function canRenderChannel( $slug ) {

		switch ( $slug ) {
			case 'whatsapp':
				return true;
		}

		return true;
	}

	public function getLinkAttributes( $name, $contactPath, $data = array(), $as_string = false ) {
		$default_attributes = array_merge(
			array(
				'rel'          => 'nofollow noopener',
				'data-channel' => $name,
			),
			$data
		);
		$attributes         = array();
		$children           = $this->getProp( "channels.{$name}.children", array() );

		if ( count( $children ) < 2 ) {
			$value = '';
			switch ( $name ) {
				case 'whatsapp':
					$value = $this->getProp( "{$contactPath}.number" );
					break;
				case 'phone':
					$value = $this->getProp( "{$contactPath}.number" );
					break;
				case 'email':
					$value = $this->getProp( "{$contactPath}.to" );
					break;
				case 'messenger':
					$value = $this->getProp( "{$contactPath}.username" );
					break;

				case 'instagramDm':
					$value = $this->getProp( "{$contactPath}.username" );
					break;
				case 'instagramPage':
					$value = $this->getProp( "{$contactPath}.page" );
					break;
				case 'wechat':
					$value = $this->getProp( "{$contactPath}.qr.url" );
					break;
				case 'snapchat':
					$value = $this->getProp( "{$contactPath}.userid" );
					break;
				case 'discord':
					$value = $this->getProp( "{$contactPath}.invitationCode" );
					break;
				case 'telegram':
					$value = $this->getProp( "{$contactPath}.username" );
					break;
				case 'sms':
					$value = $this->getProp( "{$contactPath}.number" );
					break;
				case 'tiktok':
					$value = $this->getProp( "{$contactPath}.username" );
					break;
				case 'x':
					$value = $this->getProp( "{$contactPath}.username" );
					break;
				case 'maps':
					$value = $this->getProp( "{$contactPath}.location" );
					break;
			}

			$attributes = Channel::buildChannelLinkAttributes( $name, $value );
		}

		$attributes = array_merge( $default_attributes, $attributes );

		if ( $as_string ) {
			return Utils::htmlAttributesToString( $attributes );
		}

		return $attributes;
	}

	public function printSiteLeadsButton() {
		if ( count( $this->channels ) < 2 ) {
			return;
		}
		$typography   = $this->getProp( 'typography' );
		$defaultState = $this->getProp( 'defaultState' );
		if ( $defaultState === 'expanded' ) {
			return;
		}

		$bgColor      = $this->getStyle(
			'background',
			'blue',
			array(
				'styledComponent' => 'icon',
			)
		);
		$color        = $this->getStyle(
			'color',
			'blue',
			array(
				'styledComponent' => 'icon',
			)
		);
		$borderRadius = '100%';

		$ctaTextColor = $this->getProp( 'cta.textColor' );
		$ctaBgColor   = $this->getProp( 'cta.backgroundColor' );

		$labelClasses = array( 'fc-button-label' );
		$ctaEnabled   = $this->getProp( 'cta.enabled' );
		$textFormat   = $this->getProp( 'cta.text.format' );
		if ( $ctaEnabled ) {
			if ( $textFormat ) {
				foreach ( $textFormat as $key => $value ) {
					$labelClasses[] = "siteleads-{$value}-text";
				}
			}

			$shape = $this->getProp( 'cta.shape', null );
			if ( $shape === 'rounded' ) {
				$labelClasses[] = 'siteleads-rounded-shape';
			}
		}

		// Box Shadow
		$boxShadow = $this->getStyle( 'boxShadow', '0', array( 'styledComponent' => 'icon' ) );
		// Border width
		$borderWidth = $this->getStyle( 'borderWidth', 0, array( 'styledComponent' => 'icon' ) );
		// Border Color
		$borderColor = $this->getStyle( 'borderColor', 0, array( 'styledComponent' => 'icon' ) );

		$desktopWidgetColor = $bgColor;

		if ( count( $this->channels ) > 1 ) {
			?>
			<button class="siteleads-button siteleads-init-animation" href="javascript:void(0)"
					style="
						--desktop-widget-color: <?php echo esc_attr( $desktopWidgetColor ); ?>;
						box-shadow: <?php printf( 'var(--sl-shadow-%s)', esc_attr( $boxShadow ) ); ?>;
						">
				<span class="fc-button-icon fc-close-icon" style="
					color: <?php echo esc_attr( $bgColor ); ?>;
					background-color: <?php echo esc_attr( $bgColor ); ?>;
					border-radius: <?php echo esc_attr( $borderRadius ); ?>;
					border-width: <?php echo esc_attr( $borderWidth ); ?>px;
					border-color: <?php echo esc_attr( $borderColor ); ?>;
					--sl-icon-color: <?php echo esc_attr( $color ); ?>;
					">
					<?php Utils::printIconAsset( 'close.svg' ); ?>
				</span>
				<span class="fc-button-icon fc-open-icon" style="<?php echo esc_attr( $this->printSiteleadsButtonStyles() ); ?>">
					<?php $this->printWidgetSvgIcon(); ?>
				</span>
			</button>
			<?php
		}
		?>
		<?php
		if ( $ctaEnabled ) {
			?>
			<span class="<?php echo esc_attr( implode( ' ', $labelClasses ) ); ?>" style="
				color: <?php echo esc_attr( $ctaTextColor ); ?>;
				background-color: <?php echo esc_attr( $ctaBgColor ); ?>;
				border-color: <?php echo esc_attr( $ctaTextColor ); ?>;
				font-family: <?php echo esc_attr( $typography ? $typography : 'inherit' ); ?>
				">
				<?php echo esc_html( $this->getProp( 'cta.text.value' ) ); ?>
			</span>
			<?php
		}
		?>
		<?php
	}

	public function printSiteleadsButtonStyles( $isAgentButton = false, $returnAsArray = false ) {
		$popupView                 = $this->getProp( 'popupView' );
		$isTryingAgent             = $this->getProp( 'isTryingAgent', false );
		$isTryingAgentWithChannels = $this->getProp( 'isTryingAgentWithChannels', false );

		$bgColor      = $this->getStyle(
			'background',
			'red',
			array(
				'styledComponent' => 'icon',
			)
		);
		$color        = $this->getStyle(
			'color',
			'red',
			array(
				'styledComponent' => 'icon',
			)
		);
		$type         = $this->getStyle( 'type', null, array( 'styledComponent' => 'icon' ) );
		$borderRadius = '100%';
		// Border width
		$borderWidth = $this->getStyle( 'borderWidth', 0, array( 'styledComponent' => 'icon' ) );
		// Border Color
		$borderColor = $this->getStyle( 'borderColor', 0, array( 'styledComponent' => 'icon' ) );

		$styles = array(
			'border-radius'    => $borderRadius,
			'border-width'     => $borderWidth . 'px',
			'border-color'     => $borderColor,
			'background-color' => $color,
			'aspect-ratio'     => '1 / 1',
		);

		if ( ( ! $isAgentButton && $popupView['desktop'] === 'simple' ) || $popupView['desktop'] === 'chat' || ( $isTryingAgent && ! $isTryingAgentWithChannels ) ) {
			$styles['--sl-icon-color']  = $color;
			$styles['background-color'] = $bgColor;
		} elseif ( $isAgentButton ) {
			$styles['--sl-icon-color']  = $this->getProp( 'channels.aiAgent.backgroundColor' );
			$styles['background-color'] = $this->getProp( 'channels.aiAgent.backgroundColor' );
		}

		if ( $returnAsArray ) {
			return $styles;
		}

		return $this->convertStyleArrayToString( $styles );
	}

	public function printWidgetSvgIcon() {
		$type = $this->getStyle( 'type', null, array( 'styledComponent' => 'icon' ) );

		if ( $type === 'custom' ) {
			$customUrl = $this->getProp( 'customIconUrl', false );
			if ( $customUrl ) {
				echo '<img style="object-fit:cover;"  src="' . esc_url( $customUrl ) . '" alt="' . esc_attr( __( 'Widget Icon', 'siteleads' ) ) . '" width="100%" height="100%" />';
			}

			return;
		}

		$svg = Utils::getIconAsset( 'widget-icons/' . $type . '.svg' );

		printf( '<span class="siteleads-widget-svg-wrapper">%s</span>', wp_kses( $svg, Utils::getIconAllowedHtml() ) );
	}

	public static function createFromTemplate( $params = array() ) {
		$content  = file_get_contents( Utils::getFilePath( 'defaults/default-data.json' ) );
		$content  = json_decode( $content, true );
		$name     = LodashBasic::get( $params, 'name', __( 'Sample Widget', 'siteleads' ) );
		$template = LodashBasic::get( $content, 'widgetTemplate' );
		if ( empty( $template ) ) {
			return;
		}
		LodashBasic::set( $template, 'props.name', $name );
		$newId   = 'widget-kubio';
		$changes = array(
			$newId => $template,
		);

		$currentData = static::getDataFromDatabase();
		$ids         = LodashBasic::get( $currentData, 'widgets.props.ids', array() );
		$ids[]       = $newId;
		$ids         = array_unique( $ids );
		$newData     = LodashBasic::mergeSkipSeqArray( $currentData, $changes );

		LodashBasic::set( $newData, 'widgets.props.ids', $ids );
		static::updatePluginDataContent( $newData );

		return array_merge(
			$template,
			array(
				'id' => $newId,
			)
		);
	}

	public static function findById( $id ) {
		$currentData = static::getPLuginData();
		if ( ! array_key_exists( $id, $currentData ) ) {
			return null;
		}

		return new FCWidget( $id );
	}

	public function updateParams( $params ) {
		$phoneNr    = LodashBasic::get( $params, 'phone.phoneNr' );
		$whatsappNr = LodashBasic::get( $params, 'whatsapp.phoneNr' );
		$hasChanges = false;
		if ( ! empty( $phoneNr ) ) {
			$this->setProp( 'channels.phone.number', $phoneNr );
			$hasChanges = true;
		}
		if ( ! empty( $whatsappNr ) ) {
			$this->setProp( 'channels.whatsapp.number', $whatsappNr );
			$hasChanges = true;
		}
		if ( $hasChanges ) {
			$this->saveChanges();
		}
	}

	public function enqueueFontsUsedByContacts() {
		foreach ( $this->channels as $channel ) {
			$children = $channel->getChannelProp( 'children', array() );
			if ( count( $children ) < 2 || $channel->name === 'aiAgent' ) {
				continue;
			}

			$setting = $channel->getChannelProp( 'contactSettings.headline.fontSettings' );

			// Headline message font settings
			$family = isset( $setting['family'] ) ? $setting['family'] : null;
			$weight = isset( $setting['weight'] ) ? $setting['weight'] : null;
			if ( $family && $weight ) {
				FCWidgets::require_google_font( $family, $weight );
			}

			// Welcome Text message font settings
			$setting = $channel->getChannelProp( 'contactSettings.welcomeText.fontSettings' );
			$family  = isset( $setting['family'] ) ? $setting['family'] : null;
			$weight  = isset( $setting['weight'] ) ? $setting['weight'] : null;
			if ( $family && $weight ) {
				FCWidgets::require_google_font( $family, $weight );
			}
		}
	}

	public function enqueueDesktopChatViewFonts() {
		$popupView = $this->getProp( 'popupView.desktop' );

		if ( $this->device !== 'desktop' || $popupView !== 'chat' ) {
			return;
		}

		// Header message font settings
		$family = $this->getProp( 'chatView.headerMessage.fontSettings.family' );
		$weight = $this->getProp( 'chatView.headerMessage.fontSettings.weight' );
		if ( $family ) {
			FCWidgets::require_google_font( $family, $weight );
		}

		// Welcome Text message font settings
		$family = $this->getProp( 'chatView.welcomeMessage.fontSettings.family' );
		$weight = $this->getProp( 'chatView.welcomeMessage.fontSettings.weight' );
		if ( $family ) {
			FCWidgets::require_google_font( $family, $weight );
		}
	}
}
