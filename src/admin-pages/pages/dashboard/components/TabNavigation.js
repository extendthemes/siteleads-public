import { useState } from '@wordpress/element';
import {
	Tabs,
	TabsList,
	TabsTrigger,
	TabsContent,
} from '@siteleads/shadcn-ui/components/ui/tabs.jsx';
import { __ } from '@wordpress/i18n';

const tabData = [
	{
		key: 'welcome',
		label: __('Welcome', 'siteleads'),
		content: <div>{__('Welcome to the dashboard!', 'siteleads')}</div>,
	},
	{
		key: 'analytics',
		label: __('Analytics', 'siteleads'),
		content: <div>{__('Analytics content', 'siteleads')}</div>,
	},
	{
		key: 'leads',
		label: __('Leads', 'siteleads'),
		content: <div>{__('Leads content', 'siteleads')}</div>,
	},
	{
		key: 'settings',
		label: __('Settings', 'siteleads'),
		content: <div>{__('Settings content', 'siteleads')}</div>,
	},
	{
		key: 'widgets',
		label: __('Widgets', 'siteleads'),
		content: <div>{__('Widgets content', 'siteleads')}</div>,
	},
];

const TabNavigation = () => {
	const [activeTab, setActiveTab] = useState('welcome');

	// Only show content for welcome/widgets, or for other tabs if neither is selected
	const visibleTabs = ['welcome', 'widgets'].includes(activeTab)
		? [activeTab]
		: tabData
				.filter((tab) => tab.key !== 'welcome' && tab.key !== 'widgets')
				.map((tab) => tab.key);

	return (
		<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
			<TabsList>
				{tabData.map((tab) => (
					<TabsTrigger key={tab.key} value={tab.key}>
						{tab.label}
					</TabsTrigger>
				))}
			</TabsList>
			{tabData.map(
				(tab) =>
					visibleTabs.includes(tab.key) && (
						<TabsContent key={tab.key} value={tab.key}>
							{tab.content}
						</TabsContent>
					)
			)}
		</Tabs>
	);
};

export default TabNavigation;
