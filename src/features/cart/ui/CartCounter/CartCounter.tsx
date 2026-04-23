import { memo } from 'react';
import classNames from 'classnames';
import { Button } from '../../../../shared/ui/Button';
import { Input } from '../../../../shared/ui/Input';
import { useCartCount } from '../../model/useCartCount';
import s from './CartCounter.module.css';

type CartCounterProps = {
	productId: string;
};

const CartCounterComponent = ({ productId }: CartCounterProps) => {
	const { count, stock, handleSetCount, handleIncrement, handleDecrement } =
		useCartCount(productId);

	return (
		<div className={classNames(s['button-count'])}>
			<Button
				onClick={handleDecrement}
				className={classNames(s['button-count__minus'])}>
				-
			</Button>
			<Input
				onChange={handleSetCount}
				type='number'
				className={classNames(s['button-count__num'])}
				value={count}
			/>
			<Button
				onClick={handleIncrement}
				className={classNames(s['button-count__plus'])}
				disabled={count >= stock}>
				+
			</Button>
		</div>
	);
};

export const CartCounter = memo(CartCounterComponent);
