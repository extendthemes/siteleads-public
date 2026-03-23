import { useState } from '@wordpress/element';
import { Save } from 'lucide-react';

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@siteleads/shadcn-ui/components/ui/select.jsx';
import { __ } from '@wordpress/i18n';

const defaultOptions = [
	{ label: __('Save Widget', 'siteleads'), value: 'save' },
	{ label: __('Save & Exit', 'siteleads'), value: 'save-exit' },
	{ label: __('Save & Publish', 'siteleads'), value: 'save-publish' },
];

export default function DropdownButton({
	options = defaultOptions,
	onClick,
	clickOnSelect = false,
}) {
	const [selectedItem, setSelectedItem] = useState(options[0]);

	const handleMenuItemClick = (value) => {
		const item = options.find((option) => option.value === value);

		if (!item) {
			return;
		}

		if (clickOnSelect) {
			onClick(item);
		}
		setSelectedItem(item);
		setIsOpen(false);
	};

	return (
		<Select
			className={' bg-primary'}
			defaultValue={selectedItem.value}
			onValueChange={handleMenuItemClick}
		>
			<SelectTrigger className="siteleads-dropdown-button w-max bg-primary text-background gap-1.5">
				<Save className={'text-background mr-1'} size={16} />
				<SelectValue
					className={'!text-background'}
					value={selectedItem.value}
				/>
			</SelectTrigger>
			<SelectContent>
				{options.map((option) => (
					<SelectItem key={option.value} value={option.value}>
						{option.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
