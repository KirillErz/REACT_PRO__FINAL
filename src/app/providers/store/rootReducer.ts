import { combineReducers } from 'redux';
import { cartSlice } from '../../../entities/cart';
import { userSlice } from '../../../entities/user';
import { productsSlice } from '../../../shared/store/slices/products';
import { authApi } from '../../../features/auth/model/authApi';
import { productsApi } from '../../../shared/api/queries/productsApi';

export const rootReducer = combineReducers({
	[userSlice.name]: userSlice.reducer,
	[cartSlice.name]: cartSlice.reducer,
	[productsSlice.name]: productsSlice.reducer,
	[authApi.reducerPath]: authApi.reducer,
	[productsApi.reducerPath]: productsApi.reducer,
});
