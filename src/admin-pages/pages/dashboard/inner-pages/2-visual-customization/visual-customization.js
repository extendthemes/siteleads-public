/* eslint-disable no-restricted-syntax */
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { __ } from '@wordpress/i18n';
import { useDataHelper } from '@siteleads/core';

import { withInstanceId } from '@wordpress/compose';

import DesktopViewDesign from './desktop-view-design';
import MobileViewDesign from './mobile-view-design';
import GreetingDesign from './greeting-design';
import ViewControl from './view-control';
import CommonTabSettings from '@siteleads/admin-pages/pages/dashboard/components/common-tab-settings';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card';
import Select2 from '@siteleads/shadcn-ui/components/wrapped/select';
import { attentionEffectOptions } from '@siteleads/admin-pages/pages/config';
import { SwitchWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path';
import { InputTextWithPath } from '@siteleads/shadcn-ui/components/wrapped/with-path/input-text-with-path';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import { ProFeature } from '@siteleads/admin-pages/components/pro-feature';

export default withErrorBoundary(
	withInstanceId(() => {
		const { dataHelper } = useDataHelper();

		return (
			<div className={'grid gap-5'}>
				<CommonTabSettings />

				<ViewControl />

				<MobileViewDesign />

				<DesktopViewDesign />

				<GreetingDesign />

				<Card>
					<CardHeader>
						<CardTitle className="uppercase">
							{__('Attention effects', 'siteleads')}
						</CardTitle>
						<CardDescription>
							{__(
								'Make your widget impossible to miss with attention effects',
								'siteleads'
							)}
						</CardDescription>
					</CardHeader>

					<CardContent className="flex gap-10 items-start">
						<div
							className={
								'grid grid-cols-6 gap-5 w-full items-start'
							}
						>
							<Select2
								label={'Attention effect'}
								value={dataHelper.getProp(
									'attentionEffect',
									'none'
								)}
								options={attentionEffectOptions}
								onChange={(newValue) =>
									dataHelper.setProp(
										'attentionEffect',
										newValue
									)
								}
								className={'flex-1'}
								width={'100%'}
								ttoltip={__(
									'Add animation to attract attention to the widget.',
									'siteleads'
								)}
							/>

							<ProFeature
								component={SwitchWithPath}
								modalProps={
									PRO_FEATURES.enable_page_title_change
								}
								label={__('Pending messages', 'siteleads')}
								path={'pendingMessages'}
								type={'props'}
								labelBefore={true}
								orientation={'vertical'}
								labelClass={
									'!text-sm !font-medium !text-foreground'
								}
								tooltip={__(
									'Show unread message indicator to draw attention',
									'siteleads'
								)}
							/>

							<ProFeature
								component={SwitchWithPath}
								modalProps={
									PRO_FEATURES.enable_page_title_change
								}
								label={__('Title animation', 'siteleads')}
								path={'customPageTitle.enabled'}
								type={'props'}
								labelBefore={true}
								orientation={'vertical'}
								labelClass={
									'!text-sm !font-medium !text-foreground'
								}
								tooltip={__(
									'Animate the browser tab title to attract attention',
									'siteleads'
								)}
							/>

							{!!dataHelper.getProp(
								'customPageTitle.enabled'
							) && (
								<div className="col-span-2">
									<InputTextWithPath
										label={__('Page title', 'siteleads')}
										path={'customPageTitle.title'}
										type={'props'}
										className={'w-full'}
									/>
								</div>
							)}
						</div>
					</CardContent>
				</Card>
			</div>
		);
	})
);
