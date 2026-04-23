import { memo, useMemo } from 'react';
import classNames from 'classnames';
import s from './ReviewList.module.css';
import { Rating } from '../../../features/rating';
import { ReviewForm } from '../../../features/review/add-review';

type ReviewListProps = {
	product: Product;
};

const ReviewListComponent = ({ product }: ReviewListProps) => {
	const reviewsList = useMemo(
		() =>
			product.reviews.map((review) => (
				<div className={s['review']} key={review.id}>
					<div className={s['review__header']}>
						<div className={s['review__name']}>{review.user.name}</div>
						<div className={s['review__date']}>
							{new Date(review.createdAt).toLocaleDateString('ru-RU')}
						</div>
					</div>
					<Rating rating={review.rating} />
					<p className={s['review__text']}>{review.text}</p>
				</div>
			)),
		[product.reviews]
	);

	return (
		<div className={classNames(s['product__reviews'])}>
			{reviewsList}

			<h2>Отзыв о товаре {product.name}</h2>
			<ReviewForm />
		</div>
	);
};

export const ReviewList = memo(ReviewListComponent);
