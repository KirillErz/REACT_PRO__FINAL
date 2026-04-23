import { configureStore } from '@reduxjs/toolkit';
import AppApi from '../../../shared/api/ApiServise';
import { rootReducer } from './rootReducer';
import { authApi } from '../../../features/auth/model/authApi';
import { productsApi } from '../../../shared/api/queries/productsApi';

export const store = configureStore({
	reducer: rootReducer,
	devTools: process.env.NODE_ENV !== 'production',
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			thunk: {
				extraArgument: AppApi,
			},
		}).concat([authApi.middleware, productsApi.middleware]),
});
