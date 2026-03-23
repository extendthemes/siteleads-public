import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import {
	RadioGroup,
	RadioGroupItem,
} from '@siteleads/shadcn-ui/components/ui/radio-group.jsx';
import { iconTypeOptions } from '@siteleads/admin-pages/pages/config';
import { useDataHelper } from '@siteleads/core';
import { cn } from '@siteleads/shadcn-ui/lib/utils';
import { useEffect, useState } from '@wordpress/element';
import { Icon } from '@wordpress/components';
import { Upload } from '@siteleads/icons';
import { MediaUpload } from '@wordpress/media-utils';
import { __ } from '@wordpress/i18n';
import SectionHeader from '@siteleads/admin-pages/components/section-header';

const name = 'type';
const commonStyleOptions = {
	styledComponent: 'icon',
};

export default withErrorBoundary(() => {
	const { dataHelper } = useDataHelper();
	const value = dataHelper.getStyle(name, null, commonStyleOptions);
	const bgColor = dataHelper.getStyle('background', null, commonStyleOptions);
	const color = dataHelper.getStyle('color', null, commonStyleOptions);

	const onChange = (val) => {
		dataHelper.setStyle(name, val, commonStyleOptions);

		if (val === 'custom') {
		}
	};

	const UploadIcon = () => {
		const value = dataHelper.getStyle('type', null, commonStyleOptions);
		const iconColor = dataHelper.getStyle(
			'color',
			null,
			commonStyleOptions
		);

		const customIconUrl = dataHelper.getProp('customIconUrl', null);
		const [selectedIcon, setSelectedIcon] = useState(null);

		useEffect(() => {
			if (customIconUrl && !selectedIcon) {
				setSelectedIcon(customIconUrl);
			}
		}, [customIconUrl, selectedIcon]);

		const onClickOption = (e, option, open) => {
			open();

			dataHelper.setStyle('type', option.value, commonStyleOptions);
		};

		return (
			<MediaUpload
				className={'siteleads-media-upload'}
				title={__('Select icon', 'siteleads')}
				onSelect={(props) => {
					if (
						!['svg+xml', 'png', 'jpg', 'jpeg'].includes(
							props.subtype
						)
					) {
						alert('Only png and svg files are supported');

						return;
					}

					setSelectedIcon(props.url);
					dataHelper.setProp('customIconUrl', props.url);
					dataHelper.setStyle('type', 'custom', commonStyleOptions);
				}}
				allowedTypes={['image/svg+xml', 'image/png']}
				accept={'png, svg+xml'}
				render={({ open }) => {
					const CUSTOM = 'custom';

					return (
						<div
							key={CUSTOM}
							className={cn(
								'flex flex-col items-center space-y-2 border-1 rounded-lg pb-2 hover:cursor-pointer',
								{
									'border-gray-300 bg-gray-100':
										value === CUSTOM,
								}
							)}
							onClick={(e) => {
								open();
							}}
						>
							<div
								className={cn(
									'flex justify-end items-end pt-2 pb-0 px-4'
								)}
								style={{
									color: bgColor,
									'--sl-icon-color': color,
								}}
							>
								<div
									className={
										'grid place-items-center w-[40px] h-[40px]'
									}
								>
									{customIconUrl && (
										<img
											src={customIconUrl}
											alt=""
											width={'100%'}
											height={'100%'}
										/>
									)}
									{!customIconUrl && (
										<Icon
											icon={Upload}
											className={'text-foreground'}
										/>
									)}
								</div>
							</div>
							<div className={'flex'}>
								<RadioGroupItem
									value={CUSTOM}
									id={'Custom' + CUSTOM}
									className={'border-muted-foreground'}
									onClick={(e) => {
										//e.stopPropagation();
										e.preventDefault();
									}}
								/>
							</div>
						</div>
					);
				}}
			/>
		);
	};

	return (
		<div>
			<SectionHeader
				title={__('Widget icon', 'siteleads')}
				description={__(
					'Adjust style and color to fit your layout',
					'siteleads'
				)}
			/>

			<RadioGroup
				id={name}
				value={value}
				onValueChange={onChange}
				className="flex gap-2.5 mt-2.5"
			>
				{iconTypeOptions.map((opt) => {
					const IconComponent = () => opt.icon;

					return (
						<div
							key={opt.value}
							className={cn(
								'flex flex-col items-center space-y-2 border-1 rounded-lg pb-2 hover:cursor-pointer',
								{
									'border-gray-300 bg-gray-100':
										value === opt.value,
								}
							)}
							onClick={() => onChange(opt.value)}
						>
							<div
								className={cn(
									'flex justify-end items-end pt-2 pb-0 px-4'
								)}
								style={{
									color: bgColor,
									'--sl-icon-color': color,
								}}
							>
								<div
									className={
										'grid place-items-center w-[40px] h-[40px]'
									}
								>
									<IconComponent fill={color} />
								</div>
							</div>
							<div className={'flex'}>
								<RadioGroupItem
									value={opt.value}
									id={opt.label + opt.value}
									className={'border-muted-foreground'}
								/>
								{/*<Label
								htmlFor={opt.label + opt.value}
								className={'text-sm text-muted-foreground'}
							>
								{opt.label}
							</Label>*/}
							</div>
						</div>
					);
				})}

				{/*Custom Icon Picker*/}
				<UploadIcon />
			</RadioGroup>
		</div>
	);
});
