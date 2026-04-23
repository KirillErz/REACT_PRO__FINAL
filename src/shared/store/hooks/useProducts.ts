import { useLocation } from 'react-router-dom';
import { useAppSelector } from '../utils';
import { useCurrentUser } from '../../../entities/user';
import { isProductLikedByUser } from '../../../entities/product';
import { productsSelectors } from '../slices/products';
import { useGetProductsQuery } from '../../api/queries/productsApi';

export const useProducts = () => {
	const { pathname } = useLocation();

	const { searchText, page, perPage, sort } = useAppSelector(
		productsSelectors.getProductsState
	);

	const isFavoritesPage = pathname === '/favorites';
	const { isLoading, isError, error, data, isFetching } = useGetProductsQuery({
		searchText,
		sort,
		page,
		perPage: isFavoritesPage ? undefined : perPage,
	});

	let products = data?.products || [];

	const user = useCurrentUser();

	if (isFavoritesPage) {
		products = products.filter((product) =>
			isProductLikedByUser(product.likes, user?.id)
		);
	}

	const productsCount = data?.length || 0;

	return {
		products,
		isLoading,
		isError,
		isFetching,
		error,
		productsCount,
	};
};
