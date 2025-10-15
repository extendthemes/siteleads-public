import ToggleableSection from '@site-leads/admin-pages/pages/settings-page/components/toggleable-section';
import {
	defaultStateOptions,
	iconTypeOptions,
	screenAlignmentOptions,
	showOptions,
	widgetSizeOptions,
} from '@site-leads/admin-pages/pages/settings-page/config';
import {
	ColorPickerControl,
	InputWithTextFormatControl,
	RadioIconControl,
	SegmentedToggleControl,
	SelectControl,
	SeparatorControl,
} from '@site-leads/controls';
import { useDataHelper } from '@site-leads/core';
import { __ } from '@wordpress/i18n';

const commonStyleOptions = {
	styledComponent: 'icon',
};

export default function CustomizationInnerPage() {
	const { dataHelper } = useDataHelper();
	const activeChannels = dataHelper.getProp('activeChannels', []);
	return (
		<div className="channel-selection-inner-page siteleads_container siteleads_customization-step --large-container">
			<SeparatorControl extendMargin={40} label={'Design'} />
			<div className={'siteleads_customization-step__design'}>
				{activeChannels?.length > 1 && (
					<div className={'siteleads-widget-icon-container'}>
						<RadioIconControl
							label={__('Widget icon', 'siteleads')}
							name={'widget-icon'}
							className={'siteleads-widget-icon'}
							options={iconTypeOptions}
							value={dataHelper.getStyle(
								'type',
								null,
								commonStyleOptions
							)}
							onChange={(newValue) =>
								dataHelper.setStyle(
									'type',
									newValue,
									commonStyleOptions
								)
							}
							showItemLabel={false}
							iconColor={dataHelper.getStyle(
								'color',
								null,
								commonStyleOptions
							)}
							size={46}
						/>
					</div>
				)}

				<SelectControl
					label={__('Position', 'siteleads')}
					className={'--vertical'}
					value={dataHelper.getStyle(
						'position',
						null,
						commonStyleOptions
					)}
					options={screenAlignmentOptions}
					onChange={(newValue) =>
						dataHelper.setStyle(
							'position',
							newValue,
							commonStyleOptions
						)
					}
				/>

				<ColorPickerControl
					label={'Color'}
					value={dataHelper.getStyle(
						'color',
						null,
						commonStyleOptions
					)}
					onChange={(newValue) =>
						dataHelper.setStyle(
							'color',
							newValue,
							commonStyleOptions
						)
					}
					liveUpdate={true}
				/>

				<SelectControl
					label={__('Size', 'siteleads')}
					className={'--vertical'}
					value={dataHelper.getProp('size')}
					options={widgetSizeOptions}
					onChange={(newValue) =>
						dataHelper.setProp('size', newValue)
					}
				/>
			</div>
			<SeparatorControl extendMargin={40} label={'Behaviour'} />
			<div className={'siteleads_customization-step__behaviour'}>
				<ToggleableSection
					title={'Call to action'}
					path={'cta.enabled'}
				>
					<SegmentedToggleControl
						label={'Visibility:'}
						className={'siteleads-call-to-action --vertical'}
						options={showOptions}
						value={dataHelper.getProp('cta.showOptions')}
						onChange={(newValue) =>
							dataHelper.setProp('cta.showOptions', newValue)
						}
					/>

					<SegmentedToggleControl
						label={'Default state:'}
						className={'siteleads-default-state'}
						value={dataHelper.getProp('defaultState')}
						options={defaultStateOptions}
						onChange={(newValue) =>
							dataHelper.setProp('defaultState', newValue)
						}
					/>

					<InputWithTextFormatControl
						label={__('Displayed text:', 'siteleads')}
						className={'siteleads-displayed-text'}
						value={dataHelper.getProp('cta.text')}
						onChange={(newValue) =>
							dataHelper.setProp('cta.text', newValue, {
								mergeData: false,
								mergeArrays: false,
							})
						}
					/>

					<div className={'siteleads-call-to-action-colors'}>
						<ColorPickerControl
							label={'Text color'}
							value={dataHelper.getProp('cta.textColor')}
							onChange={(newValue) =>
								dataHelper.setProp('cta.textColor', newValue)
							}
							liveUpdate={true}
						/>
						<ColorPickerControl
							label={'Background color'}
							value={dataHelper.getProp('cta.backgroundColor')}
							onChange={(newValue) =>
								dataHelper.setProp(
									'cta.backgroundColor',
									newValue
								)
							}
							liveUpdate={true}
						/>
					</div>
				</ToggleableSection>
			</div>
		</div>
	);
}
