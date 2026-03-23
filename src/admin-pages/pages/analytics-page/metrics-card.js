import { useState, useEffect, useRef } from '@wordpress/element';
import { channelsLabelBySlug } from '@siteleads/admin-pages/pages/config';

export default function MetricsCard({
	title,
	metricLabel,
	metricValue,
	subUnit,
	carouselLabel,
	carouselItems,
	data,
}) {
	const [currentSlide, setCurrentSlide] = useState(0);
	const carouselRef = useRef(null);

	const [isDragging, setIsDragging] = useState(false);
	const [startX, setStartX] = useState(0);
	const [scrollLeft, setScrollLeft] = useState(0);

	useEffect(() => {
		const carousel = carouselRef.current;
		if (!carousel) {
			return;
		}

		const updateDots = () => {
			// Find the currently visible item to determine the active dot
			const visibleItems = Array.from(carousel.children).filter(
				(item) => {
					const itemRect = item.getBoundingClientRect();
					const carouselRect = carousel.getBoundingClientRect();
					// Check if the item's left edge is within the carousel's visible area
					return itemRect.left >= carouselRect.left - 1;
				}
			);
			if (visibleItems.length > 0) {
				const index = Array.from(carousel.children).indexOf(
					visibleItems[0]
				);
				setCurrentSlide(index);
			}
		};

		carousel.addEventListener('scroll', updateDots);
		return () => carousel.removeEventListener('scroll', updateDots);
	}, []);

	const handleDotClick = (index) => {
		const carousel = carouselRef.current;
		if (carousel && carousel.children[index]) {
			carousel.children[index].scrollIntoView({
				behavior: 'smooth',
				block: 'nearest',
				inline: 'center',
			});
		}
	};

	const handleMouseDown = (e) => {
		setIsDragging(true);
		setStartX(e.pageX - carouselRef.current.offsetLeft);
		setScrollLeft(carouselRef.current.scrollLeft);
		e.preventDefault();
	};

	const handleMouseMove = (e) => {
		if (!isDragging) {
			return;
		}
		const x = e.pageX - carouselRef.current.offsetLeft;
		const walk = (x - startX) * 1.5; // Multiplier for faster scroll
		carouselRef.current.scrollLeft = scrollLeft - walk;
	};

	const handleMouseUp = () => {
		setIsDragging(false);
	};

	return (
		<div className="siteleads__metrics-card">
			<div className="siteleads__metrics-card__header">
				<h2 className="siteleads__metrics-card__title">{title}</h2>
				{/*<span className="siteleads__metrics-card__link">
					View Details
				</span>*/}
			</div>
			<div className="siteleads__metrics-card__metric-container">
				<p className="siteleads__metrics-card__metric-label">
					{metricLabel}
				</p>
				<p className="siteleads__metrics-card__metric-value">
					{data ? data.total : '-'}
					{subUnit && (
						<span className="siteleads__metrics-card__sub-unit">
							{subUnit}
						</span>
					)}
				</p>
			</div>
			<div className="siteleads__metrics-card__carousel-section">
				<p className="siteleads__metrics-card__carousel-label">
					{carouselLabel}
				</p>
				<div className="siteleads__metrics-card__carousel-wrapper">
					<div
						className={`siteleads__metrics-card__carousel ${
							isDragging
								? 'siteleads__metrics-card__carousel--dragging'
								: ''
						}`}
						ref={carouselRef}
						onMouseDown={handleMouseDown}
						onMouseLeave={handleMouseUp}
						onMouseUp={handleMouseUp}
						onMouseMove={handleMouseMove}
						onTouchStart={(e) => handleMouseDown(e.touches[0])}
						onTouchMove={(e) => handleMouseMove(e.touches[0])}
						onTouchEnd={handleMouseUp}
					>
						{data &&
							data.channel_totals.map((item, index) => (
								<div
									key={index}
									className="siteleads__metrics-card__channel-card"
								>
									<p className="truncate">
										{channelsLabelBySlug[item.channel]}
									</p>
									<p>{item.total}</p>
								</div>
							))}
					</div>
				</div>
			</div>
			<div className="siteleads__metrics-card__navigation-dots">
				{carouselItems.map((_, index) => (
					<span
						key={index}
						className={`siteleads__metrics-card__dot ${
							index === currentSlide
								? 'siteleads__metrics-card__dot--active'
								: ''
						}`}
						onClick={() => handleDotClick(index)}
					></span>
				))}
			</div>
		</div>
	);
}
