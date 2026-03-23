import { __ } from '@wordpress/i18n';
import { memo, useEffect, useState, useCallback } from '@wordpress/element';
import { usePageData, usePluginData } from '@siteleads/core';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';
import { Save, LoaderCircle } from 'lucide-react';
import { useValidationContext } from '@siteleads/admin-pages/pages/context';

const SaveButton = memo(
	({
		label = __('Save', 'siteleads'),
		afterSave,
		beforeSave,
		variant = 'default',
		icon = null,
		alwaysEnable = false,
	}) => {
		const { isSaving, pluginDataHasChanges } = usePluginData();

		const { saveWithValidation } = useValidationContext();

		const { agentDirtyData } = usePageData();

		const [localIsSaving, setIsLocalSaving] = useState(isSaving);

		useEffect(() => {
			if (isSaving !== localIsSaving) {
				setIsLocalSaving(isSaving);
			}
		}, [isSaving, localIsSaving]);

		const onClick = useCallback(async () => {
			setIsLocalSaving(true);
			await saveWithValidation({ beforeSave, afterSave });
			setIsLocalSaving(false);
		}, [saveWithValidation, beforeSave, afterSave]);

		const isDirty = pluginDataHasChanges || agentDirtyData;

		return (
			<Button
				onClick={() =>
					onClick({ label: __('Save', 'siteleads'), value: 'save' })
				}
				disabled={isSaving || (!isDirty && !alwaysEnable)}
				variant={variant}
			>
				{label}
				{isSaving && (
					<LoaderCircle
						className={
							'text-background mr-0.5 animate animate-spin'
						}
						size={16}
					/>
				)}
				{!isSaving && (
					<>
						{icon ? icon : null}
						{!icon && (
							<Save
								className={'text-background mr-0.5'}
								size={16}
							/>
						)}
					</>
				)}
			</Button>
		);
	}
);

export { SaveButton };
