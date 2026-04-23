import { useCartProducts } from '../../../entities/cart';
import { Card as ProductCardEntity } from '../../../entities/product';
import { CartCounter, useAddToCart } from '../../cart';
import { LikeButton } from '../../product-like';
import { Button } from '../../../shared/ui/Button';
import s from '../../../entities/product/ui/Card/Card.module.css';
import { Link } from 'react-router-dom';

type CardProps = {
	product: Product;
};

export const ProductCard = ({ product }: CardProps) => {
	const { id } = product;
	const cartProducts = useCartProducts();
	const isProductInCart = cartProducts.some((p) => p.id === id);
	const { addProductToCart } = useAddToCart();

	return (
		<ProductCardEntity
			product={product}
			wrapLink={({ children, className, product }) => (
				<Link className={className} to={`/products/${product.id}`}>
					{children}
				</Link>
			)}
			topRightContent={<LikeButton product={product} />}
			bottomContent={
				isProductInCart ? (
					<CartCounter productId={id} />
				) : (
					<Button
						onClick={() => addProductToCart({ ...product, count: 1 })}
						disabled={isProductInCart}
						className={`${s.card__cart} ${s.card__btn} ${s.card__btn_type_primary}`}>
						В корзину
					</Button>
				)
			}
		/>
	);
};
