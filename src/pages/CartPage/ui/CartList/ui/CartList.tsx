import { memo, useMemo } from 'react';
import { CartItem } from '../../CartItem';
import s from '../../CartPage.module.css';
import classNames from 'classnames';

type CartListProps = {
	products: CartProduct[];
};

const CartListComponent = ({ products }: CartListProps) => {
	const productsList = useMemo(
		() => products.map((p) => <CartItem product={p} key={p.id} />),
		[products]
	);

	return <div className={classNames(s['cart-list'])}>{productsList}</div>;
};

export const CartList = memo(CartListComponent);
