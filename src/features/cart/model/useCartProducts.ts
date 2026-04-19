import { cartSelectors } from '../../../shared/store/slices/cart';
import { useAppSelector } from '../../../shared/store/utils';

export const useCartProducts = () => {
	return useAppSelector(cartSelectors.getCartProducts);
};

export const useCartProductsCount = () => {
	const cartProducts = useCartProducts();
	return cartProducts.length;
};
