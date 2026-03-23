import { BaseControl, TextareaControl } from '@wordpress/components';
import { useDataHelper, usePageData, usePluginData } from '@siteleads/core';
import { getBackendData } from '@siteleads/utils';
import { useState } from '@wordpress/element';
import _ from 'lodash';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';

const showDebug = getBackendData('showDebug');

const DebugComponent = () => {
	const { dataHelper } = useDataHelper();
	const { pluginData, pluginDataDiff, lastPluginDataDiff } = usePluginData();
	const { currentWidgetId, isEditingWidget, currentPage } = usePageData();

	const [localShow, setLocalShow] = useState(false);

	if (!pluginData || !showDebug) {
		return null;
	}

	const { widgetTemplate, internal, ...restObj } = pluginData || {};

	return (
		<div className={'px-4 mb-1'}>
			<hr className={'spacing mb-4'} />
			<div className={'flex justify-center w-full'}>
				<Button onClick={() => setLocalShow(!localShow)}>
					Toggle debug
				</Button>
			</div>

			{localShow && (
				<BaseControl>
					<h2>Internal States</h2>
					<p>
						<b>currentPage</b>: {currentPage?.path}
					</p>
					<p>
						<b>currentWidgetId</b>: {currentWidgetId}
					</p>
					<p>
						<b>isEditingWidget</b>:{' '}
						{isEditingWidget ? 'true' : 'false'}
					</p>
					<p>
						<b>currentStep</b>:{' '}
						{_.get(
							pluginData,
							`${currentWidgetId}.props.channels.aiAgent.currentStep`
						)}
					</p>

					<div
						className={
							'siteleads__debug-container grid grid-cols-4 gap-x-6 gap-y-14'
						}
					>
						<div className={'flex h-[500px] w-full'}>
							<TextareaControl
								label={'Main keys'}
								//rows={40}
								value={JSON.stringify(
									Object.keys(restObj ? restObj : {}) || {},
									null,
									4
								)}
							/>
						</div>

						<div className={'flex h-[500px] w-full'}>
							<TextareaControl
								label={`Datahelper - ${currentWidgetId}`}
								//rows={40}
								value={JSON.stringify(
									dataHelper.data || {},
									null,
									4
								)}
							/>
						</div>

						<div className={'flex h-[500px] w-full'}>
							<TextareaControl
								label={`Changes for Datahelper - ${currentWidgetId}`}
								//rows={40}
								value={JSON.stringify(
									pluginDataDiff || {},
									null,
									4
								)}
							/>
						</div>

						<div className={'flex h-[500px] w-full'}>
							<TextareaControl
								label={`Last change Datahelper - ${currentWidgetId}`}
								//rows={40}
								value={JSON.stringify(
									lastPluginDataDiff || {},
									null,
									4
								)}
							/>
						</div>

						<div className={'flex h-[500px] w-full'}>
							<TextareaControl
								label={'Plugin Data'}
								//rows={40}
								value={JSON.stringify(restObj || {}, null, 4)}
							/>
						</div>
					</div>
				</BaseControl>
			)}
		</div>
	);
};

export { DebugComponent };
