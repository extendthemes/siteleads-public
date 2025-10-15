import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@site-leads/shadcn-ui/components/ui/select.jsx';
import { useState } from '@wordpress/element';

export default function Select2({
	label,
	value,
	options = [],
	width = '180px',
	onChange,
}) {
	const [theValue, setTheValue] = useState(value);

	const onChangeValue = (newValue) => {
		setTheValue(newValue);
		onChange(newValue);
	};

	return (
		<div className="flex flex-col gap-1.5">
			<span className={'block text-[14px] font-semibold'}>{label}</span>
			<Select value={theValue} onValueChange={onChangeValue}>
				<SelectTrigger
					className={`siteleads-shadcn-select w-[${width}] bg-white`}
				>
					<SelectValue placeholder="Select..." />
				</SelectTrigger>
				<SelectContent>
					{options?.map((option, index) => (
						<SelectItem key={index} value={option.value}>
							{option.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
}
