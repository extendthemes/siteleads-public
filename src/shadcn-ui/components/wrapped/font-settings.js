import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { fontWeightOptions } from '@siteleads/admin-pages/pages/config';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card';
import { Label } from '@siteleads/shadcn-ui/components/ui/label';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@siteleads/shadcn-ui/components/ui/popover';
import { __ } from '@wordpress/i18n';

import { ColorPickerControl } from '@siteleads/controls';
import { VirtualizedCombobox } from '@siteleads/shadcn-ui/components/ui/virtual-searchable-select';
import InputNumber from '@siteleads/shadcn-ui/components/wrapped/input-number';
import Select2 from '@siteleads/shadcn-ui/components/wrapped/select';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import googleFonts from '@siteleads/utils/google-fonts';
import { forwardRef, useEffect, useMemo, useState } from '@wordpress/element';
import { uniq } from 'lodash';
import { X } from 'lucide-react';
import { Button } from '@siteleads/shadcn-ui/components/ui/button';

const defaultSettingKeys = {
	family: 'family',
	weight: 'weight',
	size: 'size',
	color: 'color',
	align: 'align',
};

const defaultSettingsConfig = {
	family: true,
	weight: true,
	size: true,
	color: false,
	align: false,
};

const normalizeSettingKey = (settingKey) => {
	// if settingPath is function then call it with basePath
	if (typeof settingKey === 'function') {
		return settingKey();
	}

	return `${settingKey}`;
};

const normalizeAvailableSetting = (settings, key) => {
	if (!Object.hasOwn(settings, key) || settings[key] === true) {
		return defaultSettingKeys[key];
	}

	if (settings[key] === false) {
		return false;
	}

	return normalizeSettingKey(settings[key]);
};

const FontListLabel = ({ font }) => {
	useEffect(() => {
		const linkId = `font-${font.replace(/\s+/g, '-')}`;
		if (!document.getElementById(linkId)) {
			const link = document.createElement('link');

			const url = new URL('https://fonts.googleapis.com/css2');
			url.searchParams.append('family', font.replace(/\s+/g, '+'));
			url.searchParams.append('display', 'swap');
			link.id = linkId;
			link.rel = 'stylesheet';
			link.href = url.toString();
			document.head.appendChild(link);
		}

		return () => {
			const linkElement = document.getElementById(linkId);
			if (linkElement) {
				document.head.removeChild(linkElement);
			}
		};
	}, [font]);

	return <span style={{ fontFamily: `'${font}', sans-serif` }}>{font}</span>;
};

const googleFontsOptions = googleFonts.map((font) => ({
	value: font.family,
	label: <FontListLabel font={font.family} />,
	selectionLabel: font.family,
}));

const DefaultTrigger = forwardRef((props, ref) => (
	<button
		ref={ref}
		{...props}
		type="button"
		className={cn(
			'underline inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground bg-white hover:bg-secondary h-9 w-9 p-2 rounded-lg transition-all duration-200 border cursor-pointer',
			props.className
		)}
	>
		<span className={'mb-0.5'}>{__('Aa', 'siteleads')}</span>
	</button>
));

const Base = ({
	label,
	popoverTitle,
	popoverDescription,
	orientation = 'horizontal',
	availableSetting = defaultSettingsConfig,
	value,
	onChange,
	children,
}) => {
	const [isOpen, setIsOpen] = useState(false);

	const fontSettings = useMemo(() => {
		return ['family', 'weight', 'size', 'color', 'align'].reduce(
			(acc, key) => {
				const settingPath = normalizeAvailableSetting(
					availableSetting,
					key
				);
				if (settingPath !== false) {
					acc[key] = settingPath;
				}
				return acc;
			},
			{}
		);
	}, [availableSetting]);

	const family = useMemo(() => {
		if (!fontSettings.family) {
			return null;
		}

		return value?.[fontSettings.family] || null;
	}, [fontSettings.family, value]);

	const availableFontWeights = useMemo(() => {
		let options = ['400'];

		if (family) {
			const { variants } = googleFonts.find(
				(f) => f.family === family
			) || {
				variants: ['regular'],
			};

			options = uniq(
				variants.map((variant) => {
					let weightValue = variant;
					if (variant === 'regular' || variant === 'italic') {
						weightValue = '400';
					}
					weightValue = weightValue.replace('italic', '');

					return weightValue;
				})
			);
		}

		return fontWeightOptions.filter((option) => {
			return options.includes(option.value);
		});
	}, [family]);

	return (
		<div
			className={cn('sl-font-settings flex gap-1.5', {
				'flex-col': orientation === 'vertical',
				'flex-row items-center': orientation === 'horizontal',
			})}
		>
			{label && <Label className={'!font-medium'}>{label}</Label>}
			<Popover open={isOpen} onOpenChange={setIsOpen}>
				<PopoverTrigger asChild>
					{children || <DefaultTrigger />}
				</PopoverTrigger>
				<PopoverContent className="w-[340px] p-0" align="end">
					<Card className="relative border-0 shadow-none p-2.5 space-y-4">
						<Button
							variant={'ghost'}
							className={'absolute top-1 right-1'}
							onClick={() => setIsOpen(false)}
						>
							<X size={16} className={'text-muted-foreground'} />
						</Button>
						<CardHeader className="p-0">
							<CardTitle className="text-sm font-medium leading-[150%] text-foreground mb-0 tracking-[0.5%]">
								{popoverTitle ??
									__('Font Settings', 'siteleads')}
							</CardTitle>
							<CardDescription className="text-sm font-normal leading-[150%] text-muted-foreground tracking-[0.5%]">
								{popoverDescription ??
									__(
										'Customize typography related settings',
										'siteleads'
									)}
							</CardDescription>
						</CardHeader>

						<CardContent className="p-0 space-y-2">
							{!!fontSettings.color && (
								<ColorPickerControl
									label={__('Color', 'siteleads')}
									className={'w-full'}
									labelClassName={'min-w-[120px]'}
									containerClassName={'flex-1'}
									allowHexEdit={true}
									liveUpdate={true}
									modalClassName={'!top-[100%] !left-[100%]'}
									orientation={'horizontal'}
									value={value?.[fontSettings.color]}
									onChange={(currentValue) => {
										onChange({
											...value,
											[fontSettings.color]: currentValue,
										});
									}}
								/>
							)}
							{!!fontSettings.family && (
								<VirtualizedCombobox
									label={__('Font', 'siteleads')}
									options={googleFontsOptions}
									orientation="horizontal"
									labelClassName={'min-w-[120px]'}
									onChange={(currentValue) => {
										const updates = {
											[fontSettings.family]: currentValue,
										};

										if (!!fontSettings.weight) {
											updates[fontSettings.weight] =
												'400';
										}

										onChange({
											...value,
											...updates,
										});
									}}
									value={family}
								/>
							)}
							{!!fontSettings.weight && (
								<Select2
									label={__('Weight', 'siteleads')}
									options={availableFontWeights}
									orientation="horizontal"
									labelClassName={'min-w-[120px]'}
									value={value?.[fontSettings.weight]}
									onChange={(currentValue) => {
										onChange({
											...value,
											[fontSettings.weight]: currentValue,
										});
									}}
								/>
							)}
							{!!fontSettings.size && (
								<InputNumber
									label={__('Size', 'siteleads')}
									orientation="horizontal"
									placeholder=""
									min={8}
									max={48}
									labelClassName={'min-w-[120px]'}
									value={value?.[fontSettings.size]}
									onChange={(currentValue) => {
										onChange({
											...value,
											[fontSettings.size]: currentValue,
										});
									}}
								/>
							)}
							{!!fontSettings.align && (
								<Select2
									label={__('Align', 'siteleads')}
									options={[
										{
											label: __('Left', 'siteleads'),
											value: 'left',
										},
										{
											label: __('Center', 'siteleads'),
											value: 'center',
										},
										{
											label: __('Right', 'siteleads'),
											value: 'right',
										},
										{
											label: __('Justify', 'siteleads'),
											value: 'justify',
										},
									]}
									orientation="horizontal"
									labelClassName={'min-w-[120px]'}
									value={value?.[fontSettings.align]}
									onChange={(currentValue) => {
										onChange({
											...value,
											[fontSettings.align]: currentValue,
										});
									}}
								/>
							)}
						</CardContent>
					</Card>
				</PopoverContent>
			</Popover>
		</div>
	);
};

const FontSettings = withErrorBoundary(Base);

export default FontSettings;
