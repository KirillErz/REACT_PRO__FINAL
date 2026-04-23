import classNames from 'classnames';
import { Button } from '../../../../shared/ui/Button';
import { Input } from '../../../../shared/ui/Input';
import { useAddToCart } from '../../model/useAddToCart';
import { useProductCount } from '../../model/useProductCount';
import s from './ProductCartCounter.module.css';

type ProductCartCounterProps = {
	product: Product;
};

export const ProductCartCounter = ({ product }: ProductCartCounterProps) => {
	const { count, handleCount, handleCountMinus, handleCountPlus } =
		useProductCount();
	const { addProductToCart } = useAddToCart();

	return (
		<div className={classNames('product__btn-wrap')}>
			<div className={s['button-count']}>
				<Button className={s['button-count__minus']} onClick={handleCountMinus}>
					-
				</Button>
				<Input
					type='number'
					className={s['button-count__num']}
					value={count}
					onChange={handleCount}
				/>
				<Button className={s['button-count__plus']} onClick={handleCountPlus}>
					+
				</Button>
			</div>
			<Button
				onClick={() => addProductToCart({ ...product, count })}
				className={classNames(s.button, s['button_type_primary'])}>
				В корзину
			</Button>
		</div>
	);
};
