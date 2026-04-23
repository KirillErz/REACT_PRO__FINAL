import { memo, useCallback } from 'react';
import classNames from 'classnames';
import { toast } from 'react-toastify';
import { ReactComponent as LikeSvg } from '../../../shared/assets/icons/like.svg';
import { Button } from '../../../shared/ui/Button';
import {
	IErrorResponse,
	useDeleteLikeProductMutation,
	useSetLikeProductMutation,
} from '../../../shared/api/queries/productsApi';
import { isProductLikedByUser } from '../../../entities/product';
import { useAccessToken, useCurrentUser } from '../../../entities/user';
import s from './LikeButton.module.css';

type LikeButtonProps = {
	product: Product;
};

const LikeButtonComponent = ({ product }: LikeButtonProps) => {
	const accessToken = useAccessToken();
	const user = useCurrentUser();

	const [setLike] = useSetLikeProductMutation();
	const [deleteLike] = useDeleteLikeProductMutation();

	const isLike = isProductLikedByUser(product.likes, user?.id);

	const toggleLike = useCallback(async () => {
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		const response = isLike
			? await deleteLike({ id: `${product.id}` })
			: await setLike({ id: `${product.id}` });

		if (response.error) {
			const error = response.error as IErrorResponse;
			toast.error(error.data.message);
		}
	}, [accessToken, deleteLike, isLike, product.id, setLike]);

	return (
		<Button
			className={classNames(s['card__favorite'], {
				[s['card__favorite_is-active']]: isLike,
			})}
			onClick={toggleLike}>
			<LikeSvg />
		</Button>
	);
};

export const LikeButton = memo(LikeButtonComponent);
