import { useAppSelector } from '../../../../shared/store/utils';
import { cartSelectors } from '../slice/cartSlice';

export const useCartProducts = () => {
	return useAppSelector(cartSelectors.getCartProducts);
};

export const useCartProductsCount = () => {
	const cartProducts = useCartProducts();
	return cartProducts.length;
};
