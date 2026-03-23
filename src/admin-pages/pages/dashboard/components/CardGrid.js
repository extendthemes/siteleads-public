import CustomCard from './Card';

const CardGrid = ({ cards }) => {
	return (
		<div
			className="grid grid-cols-2 gap-[40px]"
			style={{ width: 405 * 2 + 40, height: 340 }}
		>
			{cards.map((card, idx) => (
				<CustomCard key={idx} {...card} />
			))}
		</div>
	);
};

export default CardGrid;
