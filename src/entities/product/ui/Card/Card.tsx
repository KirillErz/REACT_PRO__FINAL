import { ReactNode, memo, useMemo } from 'react';
import classNames from 'classnames';
import { Price } from '../Price/Price';
import s from './Card.module.css';

type CardProps = {
	product: Product;
	topRightContent?: ReactNode;
	bottomContent?: ReactNode;
	wrapLink?: (args: {
		children: ReactNode;
		className: string;
		product: Product;
	}) => ReactNode;
};

const CardComponent = ({
	product,
	topRightContent,
	bottomContent,
	wrapLink,
}: CardProps) => {
	const { discount, price, name, tags, images } = product;

	const cardContent = useMemo(
		() => (
			<>
				<img src={images} alt={name} className={s.card__image} loading='lazy' />
				<div className={s.card__desc}>
					<Price price={price} discountPrice={discount} />
					<h3 className={s.card__name}>{name}</h3>
				</div>
			</>
		),
		[discount, images, name, price]
	);

	return (
		<article className={s.card}>
			<div
				className={classNames(s.card__sticky, s['card__sticky_type_top-left'])}>
				<span className={s.card__discount}>{discount}</span>
				{tags.length > 0 &&
					tags.map((tag) => (
						<span key={tag} className={classNames(s.tag, s.tag_type_new)}>
							{tag}
						</span>
					))}
			</div>
			{topRightContent && (
				<div
					className={classNames(
						s.card__sticky,
						s['card__sticky_type_top-right']
					)}>
					{topRightContent}
				</div>
			)}
			{wrapLink ? (
				wrapLink({
					children: cardContent,
					className: s.card__link,
					product,
				})
			) : (
				<div className={s.card__link}>{cardContent}</div>
			)}
			{bottomContent}
		</article>
	);
};

export const Card = memo(CardComponent);
