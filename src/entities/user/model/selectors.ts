import { userSelectors } from './slice/userSlice';
import { useAppSelector } from '../../../shared/store/utils';

export const useCurrentUser = () => useAppSelector(userSelectors.getUser);
export const useAccessToken = () =>
	useAppSelector(userSelectors.getAccessToken);

export { userSelectors };
