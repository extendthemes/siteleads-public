import { getBackendData } from '@siteleads/utils';
import { Modal } from '@wordpress/components';
import {
	Tabs,
	TabsList,
	TabsTrigger,
	TabsContent,
} from '@siteleads/shadcn-ui/components/ui/tabs';
import { Card, CardContent } from '@siteleads/shadcn-ui/components/ui/card';
import { useMemo, useState } from '@wordpress/element';
import { openProModal } from '@siteleads/admin-pages/components/pro-features/pro-modal';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { PRO_FEATURES } from '@siteleads/admin-pages/components/pro-features/utils';
import { __ } from '@wordpress/i18n';

const greetingTemplates = getBackendData('greetings_templates', []);

const types = [
	{
		value: '*',
		label: __('All', 'siteleads'),
		// star icon like * char
		icon: (
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M7.99714 2.5H3.83286C3.37288 2.5 3 3.07563 3 3.78571V10.2143C3 10.9244 3.37288 11.5 3.83286 11.5H7.99714C8.45712 11.5 8.83 10.9244 8.83 10.2143V3.78571C8.83 3.07563 8.45712 2.5 7.99714 2.5Z"
					stroke="currentColor"
					strokeWidth="1.25"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M16.9971 2.5H12.8329C12.3729 2.5 12 2.8198 12 3.21429V6.78571C12 7.1802 12.3729 7.5 12.8329 7.5H16.9971C17.4571 7.5 17.83 7.1802 17.83 6.78571V3.21429C17.83 2.8198 17.4571 2.5 16.9971 2.5Z"
					stroke="currentColor"
					strokeWidth="1.25"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M7.99714 14.5H3.83286C3.37288 14.5 3 14.6919 3 14.9286V17.0714C3 17.3081 3.37288 17.5 3.83286 17.5H7.99714C8.45712 17.5 8.83 17.3081 8.83 17.0714V14.9286C8.83 14.6919 8.45712 14.5 7.99714 14.5Z"
					stroke="currentColor"
					strokeWidth="1.25"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<rect
					x="11.67"
					y="11.7"
					width="5.83"
					height="5.83"
					rx="2.915"
					stroke="currentColor"
					strokeWidth="1.25"
				/>
			</svg>
		),
	},
	{
		value: 'simple',
		label: __('Simple text', 'siteleads'),
		icon: (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 20 12"
				width="20"
				height="20"
			>
				<path
					stroke="currentColor"
					strokeWidth=".833333"
					d="M3.33301.416992H16.667c1.6106.000176 2.9158 1.305448 2.916 2.916018v5.33398c-.0002 1.61061-1.3054 2.91581-2.916 2.91601H3.33301C1.72244 11.5828.417168 10.2776.416992 8.66699V3.33301C.417168 1.72244 1.72244.417168 3.33301.416992Z"
				/>
				<path
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="1.25"
					d="m2.66669 9.33335 3.33333-6.66666 3.33333 6.66666m5.50005.00002c1.3807 0 2.5-1.11928 2.5-2.5 0-1.38071-1.1193-2.5-2.5-2.5s-2.5 1.11929-2.5 2.5c0 1.38072 1.1193 2.5 2.5 2.5ZM3.48151 7.66669H8.3704m8.963-3.33332v5"
				/>
			</svg>
		),
	},
	{
		value: 'narrow',
		label: __('Narrow card', 'siteleads'),
		icon: (
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M16.4 7H3.6C2.71634 7 2 7.3731 2 7.83333V11.1667C2 11.6269 2.71634 12 3.6 12H16.4C17.2837 12 18 11.6269 18 11.1667V7.83333C18 7.3731 17.2837 7 16.4 7Z"
					stroke="currentColor"
					strokeWidth="1.25"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
	},
	{
		value: 'vertical',
		label: __('Vertical card', 'siteleads'),
		icon: (
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M13.3333 1.66666H6.66667C5.74619 1.66666 5 2.41285 5 3.33332V16.6667C5 17.5871 5.74619 18.3333 6.66667 18.3333H13.3333C14.2538 18.3333 15 17.5871 15 16.6667V3.33332C15 2.41285 14.2538 1.66666 13.3333 1.66666Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
	},
	{
		value: 'horizontal',
		label: __('Horizontal card', 'siteleads'),
		icon: (
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M16.6667 5H3.33335C2.41288 5 1.66669 5.74619 1.66669 6.66667V13.3333C1.66669 14.2538 2.41288 15 3.33335 15H16.6667C17.5872 15 18.3334 14.2538 18.3334 13.3333V6.66667C18.3334 5.74619 17.5872 5 16.6667 5Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
	},
	{
		value: 'circle',
		label: __('Circle card', 'siteleads'),
		icon: (
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M10 18.3333C14.6024 18.3333 18.3334 14.6024 18.3334 9.99999C18.3334 5.39762 14.6024 1.66666 10 1.66666C5.39765 1.66666 1.66669 5.39762 1.66669 9.99999C1.66669 14.6024 5.39765 18.3333 10 18.3333Z"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		),
	},
];

export const GreetingTemplatesModal = ({
	onClose,
	onSelectTemplate,
	selectedType: initialSelectedType,
	selectedTemplate,
}) => {
	const [selectedType, setSelectedType] = useState(
		initialSelectedType || '*'
	);

	const filteredTemplates = useMemo(() => {
		if (selectedType === '*') {
			return greetingTemplates;
		}

		return greetingTemplates.filter(
			(template) => template.type === selectedType
		);
	}, [selectedType]);

	return (
		<Modal
			shouldCloseOnClickOutside={true}
			onRequestClose={onClose}
			className="siteleads-greeting-templates-modal"
			overlayClassName="siteleads-greeting-templates-modal-overlay"
			title="Greeting Templates"
		>
			<div className="siteleads-greeting-templates-modal-content">
				<Tabs
					className="w-full"
					value={selectedType}
					onValueChange={(t) => setSelectedType(t)}
				>
					<div className="siteleads-greeting-templates-modal-header sticky top-0 bg-background z-10 px-8 pt-4 pb-2">
						<TabsList className="w-full">
							{types.map((type) => (
								<TabsTrigger
									key={type.value}
									value={type.value}
									className={'flex-grow'}
								>
									{/* {type.label} */}
									{!!type.icon && (
										<span className="flex items-center gap-1.5">
											{type.icon}
											<span>{type.label}</span>
										</span>
									)}

									{!type.icon && <span>{type.label}</span>}
									{
										!['simple', '*'].includes(
											type.value
										) && (
											<span className="ml-2 text-[10px] text-white bg-primary py-1 px-2 rounded-[8px]">
												PRO
											</span>
										)
									}
								</TabsTrigger>
							))}
						</TabsList>
					</div>
					<TabsContent
						value={selectedType}
						className="p-8 pt-3 outline-none"
					>
						<div className="grid gap-5 grid-cols-3">
							{filteredTemplates.map((template) => (
								<Card
									key={
										template.template + ':' + template.type
									}
									className={cn(
										'shadow-none border-none',
										'relative w-72 h-56 cursor-pointer',
										'bg-secondary rounded-8',
										'hover:ring-2 hover:ring-sl-primary',
										{
											'ring-2 ring-sl-primary':
												selectedTemplate &&
												selectedTemplate.template ===
													template.template &&
												selectedTemplate.type ===
													template.type,
										}
									)}
									onClick={() => {
										const {
											preview_image: _,
											is_pro: isPro,
											...templateData
										} = template;

										if (isPro) {
											openProModal(
												PRO_FEATURES.greetings_pro_layout
											);
											return;
										}

										onSelectTemplate(templateData);
									}}
								>
									<CardContent className="">
										{template.preview_image ? (
											<img
												src={template.preview_image}
												alt={template.label}
												className="absolute inset-0 max-w-[calc(100%-16px)] max-h-[calc(100%-16px)] m-auto"
												title={template.template}
											/>
										) : (
											<div className="text-muted-foreground">
												No Preview
											</div>
										)}
									</CardContent>
								</Card>
							))}
						</div>
					</TabsContent>
				</Tabs>
			</div>
		</Modal>
	);
};
