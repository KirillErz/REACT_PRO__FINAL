import { ReactNode, memo, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';

import { useCartProducts } from '../../../entities/cart';
import { Card as ProductCardEntity } from '../../../entities/product';
import { Button } from '../../../shared/ui/Button';
import { CartCounter, useAddToCart } from '../../cart';
import { LikeButton } from '../../product-like';
import s from '../../../entities/product/ui/Card/Card.module.css';

type CardProps = {
	product: Product;
};

const ProductCardComponent = ({ product }: CardProps) => {
	const { id } = product;
	const cartProducts = useCartProducts();
	const isProductInCart = useMemo(
		() => cartProducts.some((p) => p.id === id),
		[cartProducts, id]
	);
	const { addProductToCart } = useAddToCart();

	const handleAddToCart = useCallback(() => {
		addProductToCart({ ...product, count: 1 });
	}, [addProductToCart, product]);

	const wrapCardLink = useCallback(
		({
			children,
			className,
			product: linkProduct,
		}: {
			children: ReactNode;
			className: string;
			product: Product;
		}) => (
			<Link className={className} to={`/products/${linkProduct.id}`}>
				{children}
			</Link>
		),
		[]
	);

	const topRightContent = useMemo(
		() => <LikeButton product={product} />,
		[product]
	);
	const bottomContent = useMemo(
		() =>
			isProductInCart ? (
				<CartCounter productId={id} />
			) : (
				<Button
					onClick={handleAddToCart}
					disabled={isProductInCart}
					className={`${s.card__cart} ${s.card__btn} ${s.card__btn_type_primary}`}>
					В корзину
				</Button>
			),
		[handleAddToCart, id, isProductInCart]
	);

	return (
		<ProductCardEntity
			product={product}
			wrapLink={wrapCardLink}
			topRightContent={topRightContent}
			bottomContent={bottomContent}
		/>
	);
};

export const ProductCard = memo(ProductCardComponent);
