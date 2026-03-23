import {
	Card,
	CardHeader,
	CardTitle,
	CardContent,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';

const CustomCard = ({ title, icon, value, max, description }) => {
	return (
		<Card className="flex flex-col justify-between px-3.5 py-2.5">
			<CardHeader className="flex flex-row items-center gap-4 p-0">
				{icon && <div className="text-3xl">{icon}</div>}
				<CardTitle>{title}</CardTitle>
			</CardHeader>
			<CardContent className={'p-0'}>
				<div className="text-4xl font-bold">
					{value}
					{max !== undefined && (
						<span className="text-lg font-normal"> / {max}</span>
					)}
				</div>
				{description && (
					<p className="!m-0 text-muted-foreground">{description}</p>
				)}
			</CardContent>
		</Card>
	);
};

export default CustomCard;
