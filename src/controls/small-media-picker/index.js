import { BaseControl, Icon } from '@wordpress/components';
import { memo } from '@wordpress/element';
import { image } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import { MediaUpload } from '@wordpress/media-utils';

const VideoPreview = memo(({ url }) => {
	// noinspection JSXNamespaceValidation
	return <video src={url} onContextMenu={(e) => e.preventDefault()} />;
});

const ImagePreview = memo(({ url }) => {
	// eslint-disable-next-line jsx-a11y/alt-text
	return <img src={url} />;
});

const SmallMediaPicker = (props) => {
	const { value, onChange, type = 'image' } = props;

	const url = value?.url ? value.url : value;

	const onChangeFilter = (imageData) => {
		onChange({
			id: imageData.id,
			url: imageData.url,
		});
	};

	return (
		<>
			<MediaUpload
				className={'kubio-media-upload'}
				title={__('Select image', 'siteleads')}
				onSelect={onChangeFilter}
				allowedTypes={[type]}
				render={({ open }) => (
					<>
						<BaseControl>
							{/* eslint-disable-next-line jsx-a11y/click-events-have-key-events */}
							<div
								onClick={open}
								className={'kubio-media-picker-container'}
								role="button"
								tabIndex="0"
							>
								{!url && <Icon icon={image} />}
								{type === 'image' && <ImagePreview url={url} />}
								{type === 'video' && <VideoPreview url={url} />}
							</div>
						</BaseControl>
					</>
				)}
			/>
		</>
	);
};

export { SmallMediaPicker };
