import { __ } from '@wordpress/i18n';
import { useEffect, useState } from '@wordpress/element';
import _ from 'lodash';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import { usePageData, usePluginData } from '@siteleads/core';
import NoWidgetsPlaceholder from '@siteleads/admin-pages/pages/dashboard/inner-pages/0-welcome/no-widgets-placeholder';
import { FullPageBlurryLoader } from '@siteleads/shadcn-ui/components/wrapped/blurry-loader';

export const ActionCard = ({
	title,
	description,
	items,
	image,
	actionButton,
}) => {
	return (
		<div className="w-[430px]">
			<Card className="text-center overflow-hidden">
				<CardHeader className="pt-8 items-center p-0">
					<div className={'w-full h-[222px]'}>
						<img
							src={image}
							alt={__('Smart Engagement Hub', 'siteleads')}
						/>
					</div>
					<CardTitle className="!text-2xl font-semibold !md:text-3xl mt-9.5 mb-2">
						{title}
					</CardTitle>
					<CardDescription className="!text-base !md:text-lg">
						{description}
					</CardDescription>
				</CardHeader>

				<CardContent>
					<ul className="mx-auto mt-5.5 w-max max-w-md !list-disc space-y-2 text-left !text-sm text-primary marker:text-primary !md:text-base">
						{items.map((item, index) => (
							<li key={index} className={'!mb-1'}>
								{item}
							</li>
						))}
					</ul>
				</CardContent>

				<CardFooter className="justify-center pb-8">
					{actionButton}
				</CardFooter>
			</Card>
		</div>
	);
};

function Welcome() {
	const { pluginData, hasWidgets, onChangePluginData } = usePluginData();
	const { changePageTo, isCreateAgentModalOpen } = usePageData();
	const [isLoading, setIsLoading] = useState(true);
	const [shouldRedirect, setShouldRedirect] = useState(true);

	useEffect(() => {
		if (!shouldRedirect) {
			return;
		}

		const ids = _.get(pluginData, 'widgets.props.ids', []);
		const lastUpdate = !!_.get(pluginData, 'lastUpdate', null);

		if (ids?.length > 0 || lastUpdate) {
			changePageTo('widgets');
			return;
		}

		setIsLoading(false);
		setShouldRedirect(false);
	}, [
		changePageTo,
		isCreateAgentModalOpen,
		onChangePluginData,
		pluginData,
		shouldRedirect,
	]);

	if (isLoading) {
		return <FullPageBlurryLoader />;
	}

	return (
		<div className="absolute siteleads-admin-min-fh inset-0 z-50 siteleads-hide-wp-footer">
			<NoWidgetsPlaceholder />
		</div>
	);
}

export default withErrorBoundary(Welcome);
