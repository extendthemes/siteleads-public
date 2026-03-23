import { useState } from '@wordpress/element';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@siteleads/shadcn-ui/components/ui/card.jsx';
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from '@siteleads/shadcn-ui/components/ui/carousel.jsx';
import { Button } from '@siteleads/shadcn-ui/components/ui/button.jsx';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { withErrorBoundary } from '@siteleads/admin-pages/components/error-boundery';
import { useEffect } from '@wordpress/element';
import _ from 'lodash';

const ITEMS_PER_PAGE = 3;

const StatCardCarousel = ({
	title,
	description,
	totalValue = '-',
	items = [],
	itemsPerPage = ITEMS_PER_PAGE,
	valueFormatter = (value, item) => value,
}) => {
	const [api, setApi] = useState(null);
	const [currentPage, setCurrentPage] = useState(1);

	const numberOfItems = items?.length || 0;
	const numberOfPages = Math.ceil(numberOfItems / itemsPerPage);

	useEffect(() => {
		if (!api) {
			return;
		}
		api.on('select', (carousel) => {
			setCurrentPage(carousel.selectedScrollSnap() + 1);
		});
		api.scrollTo(0);
		setCurrentPage(1);
	}, [api, items]);

	return (
		<Card className={'flex flex-col h-full'}>
			<CardHeader className={'pb-4'}>
				<CardTitle className={'!text-xl'}>{title}</CardTitle>
				{description && (
					<CardDescription>{description}</CardDescription>
				)}
			</CardHeader>
			<CardContent>
				<div className={'flex justify-between items-center'}>
					<span className={'text-3xl font-[600] leading-7.5'}>
						{totalValue}
					</span>

					{numberOfPages > 1 && (
						<div className={'flex'}>
							<Button
								variant="ghost"
								size="xs"
								className="size-8 rounded-sm"
								onClick={() => api?.scrollPrev()}
								disabled={currentPage === 1}
							>
								<ChevronLeftIcon className="w-4 h-4" />
							</Button>
							<Button
								variant="ghost"
								size="xs"
								className="size-8 rounded-sm"
								onClick={() => api?.scrollNext()}
								disabled={currentPage >= numberOfPages}
							>
								<ChevronRightIcon className="w-4 h-4" />
							</Button>
						</div>
					)}
				</div>

				<div className={'carousel-wrapper mt-2'}>
					<Carousel
						className="w-full bg-gray-100 p-0 rounded-md"
						setApi={setApi}
					>
						<CarouselContent>
							{_.chunk(items, itemsPerPage).map(
								(group, pageIndex) => (
									<CarouselItem key={pageIndex}>
										<div className={'px-3 pt-1'}>
											{group.map((item, i) => (
												<div
													key={i}
													className={
														'flex justify-between py-[8px] border-b-[1px] last:border-b-0 select-none'
													}
												>
													<span className={'text-sm'}>
														{item.label}
													</span>
													<span className={'text-sm'}>
														{valueFormatter(
															item.value,
															item
														)}
													</span>
												</div>
											))}
										</div>
									</CarouselItem>
								)
							)}
						</CarouselContent>
					</Carousel>
				</div>
			</CardContent>
		</Card>
	);
};
export default withErrorBoundary(StatCardCarousel);
