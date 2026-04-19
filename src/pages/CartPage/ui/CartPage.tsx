import s from './CartPage.module.css';
import classNames from 'classnames';
import { useCartProducts } from '../../../features/cart';
import { CartList } from './CartList';
import { CartAmount } from './CartAmount';

export const CartPage = () => {
	const products = useCartProducts();

	if (!products.length) {
		return <h1 className='header-title'>Товаров нет корзине</h1>;
	}

	return (
		<div className={classNames(s['content'], s['container'])}>
			<div className={classNames(s['content-cart'])}>
				<div className={classNames(s['cart-title'])}>
					<span>{products.length}</span> в корзине
				</div>
				<CartList products={products} />
				<CartAmount products={products} />
			</div>
		</div>
	);
};
