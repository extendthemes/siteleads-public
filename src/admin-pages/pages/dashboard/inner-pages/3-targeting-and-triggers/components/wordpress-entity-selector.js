import { __ } from '@wordpress/i18n';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useSelect } from '@wordpress/data';
import { useState, useEffect } from '@wordpress/element';
import { Badge } from '@siteleads/shadcn-ui/components/ui/badge';
import { X } from 'lucide-react';
import Select2 from '@siteleads/shadcn-ui/components/wrapped/select';
import { cn } from '@siteleads/shadcn-ui/lib/utils';

export default withErrorBoundary(
	({
		label,
		values,
		onChange,
		onRemove,
		entityType = 'postType',
		postType = 'page',
	}) => {
		const [actionOptions, setActionOptions] = useState(null);

		const { entities } = useSelect(
			(select) => {
				const { getEntityRecords } = select('core');

				const entitiesData = getEntityRecords(entityType, postType, {
					per_page: -1,
				});
				const entities =
					entitiesData?.map((page) => {
						return {
							value: page.id,
							label: page?.title?.rendered ?? page?.name,
						};
					}) ?? null;

				return {
					entities,
				};
			},
			[entityType, postType]
		);

		useEffect(() => {
			if (actionOptions && entities) {
				return;
			}
			setActionOptions(entities);
		}, [entities]);

		useEffect(() => {
			if (entities) {
				setActionOptions(entities);
			}
		}, [postType, entityType]);

		return (
			<div className={'flex flex-1 items-center gap-2'}>
				{label && <span className={'text-sm'}>{label}</span>}

				<div
					className={
						'w-full flex flex-wrap items-center gap-1 border-1 rounded-md px-3 min-h-[38px]'
					}
				>
					{values?.length >= 0 &&
						values?.map((item) => (
							<Badge
								key={item}
								variant={'secondary'}
								className={cn(
									'items-center gap-1 whitespace-nowrap my-1 text-foreground'
								)}
							>
								{
									actionOptions?.find(
										(option) => option.value === item
									)?.label
								}
								<X
									size={14}
									className={
										'siteleads-remove-item hover:cursor-pointer'
									}
									onClick={() => {
										onRemove(item);
									}}
								/>
							</Badge>
						))}

					{actionOptions?.length > values?.length && (
						<Select2
							value={''}
							isGhost={true}
							options={actionOptions}
							placeholder={__('Add item…', 'siteleads')}
							className={'flex-1 min-w-xs'}
							triggerClassName={
								'border-0 [&>svg]:hidden focus:ring-0 bg-primary-foreground'
							}
							onChange={(value) => {
								onChange(value);
							}}
							disabledOptions={values}
							hideDisabledOptions={true}
							tooltip={__(
								'Choose the exact pages or posts affected by this rule',
								'siteleads'
							)}
						/>
					)}

					{actionOptions?.length === values?.length && (
						<div className={'flex items-center h-[36px] px-3'}>
							<span
								className={'text-muted-foreground text-sm px-1'}
							>
								{__('No items left to add', 'siteleads')}
							</span>
						</div>
					)}

					{!entities && (
						<div className={'flex items-center h-[36px] px-3'}>
							<span
								className={'text-muted-foreground text-sm px-1'}
							>
								{__('Loading options…', 'siteleads')}
							</span>
						</div>
					)}
				</div>
			</div>
		);
	}
);
