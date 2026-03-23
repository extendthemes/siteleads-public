import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';

const cssStyles = `
    @keyframes random-move-1 {
        0% { transform: translate(-100px, -120px) rotate(-40.02deg); }
        25% { transform: translate(150px, 20px) scale(1.05) rotate(-30deg); }
        50% { transform: translate(-50px, 180px) rotate(-50deg); }
        75% { transform: translate(200px, 100px) scale(0.95) rotate(-35deg); }
        100% { transform: translate(-100px, -120px) rotate(-40.02deg); }
    }

    @keyframes random-move-2 {
        0% { transform: translate(100px, -150px) rotate(19.15deg); }
        30% { transform: translate(-150px, 150px) scale(0.9) rotate(35deg); }
        65% { transform: translate(180px, -20px) rotate(5deg); }
        100% { transform: translate(100px, -150px) rotate(19.15deg); }
    }

    .animate-ellipse-1 {
        animation: random-move-1 15s ease-in-out infinite alternate;
    }
    .animate-ellipse-2 {
        animation: random-move-2 18s cubic-bezier(0.42, 0, 0.58, 1) infinite alternate;
    }
`;

const DynamicBackground = () => {
	const styleEllipse30 = {
		width: '206px',
		height: '289px',
		background: 'linear-gradient(135deg, #F9BD4B 0%, #4BA5F9 100%)',
		filter: 'blur(180px)',
	};

	const styleEllipse31 = {
		width: '205.75px',
		height: '289.38px',
		background: 'linear-gradient(135deg, #AC48F9 0%, #4BA5F9 100%)',
		filter: 'blur(150px)',
	};

	return (
		<div className={'inset-0 absolute'}>
			<div className="flex items-center justify-center w-full h-full">
				<style dangerouslySetInnerHTML={{ __html: cssStyles }} />

				<div className="relative w-full h-full overflow-hidden">
					<div
						className="animate-ellipse-1 absolute rounded-full opacity-80 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
						style={styleEllipse30}
					/>

					<div
						className="animate-ellipse-2 absolute rounded-full opacity-70 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
						style={styleEllipse31}
					/>
				</div>
			</div>
		</div>
	);
};

export default withErrorBoundary(DynamicBackground);
