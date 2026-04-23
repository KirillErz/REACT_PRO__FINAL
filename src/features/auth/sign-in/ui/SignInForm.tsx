import { FC, useState } from 'react';
import {
	Avatar,
	Box,
	Button,
	Container,
	Link,
	TextField,
	Typography,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import LoadingButton from '@mui/lab/LoadingButton';
import { toast } from 'react-toastify';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';

import { useDispatch } from 'react-redux';
import { SignInFormValues } from '../../model/types';
import { signInFormSchema } from '../model/validator';
import { useSignInMutation } from '../../model/authApi';
import { userActions } from '../../../../entities/user';
import { Modal } from '../../../../shared/ui/Modal';
import { getMessageFromError } from '../../../../shared/utils';

export const SignInForm: FC = () => {
	const dispatch = useDispatch();
	const location = useLocation();
	const navigate = useNavigate();
	const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
	const [pendingValues, setPendingValues] = useState<SignInFormValues | null>(
		null
	);
	const [signInRequestFn, { isLoading: isSignInLoading }] = useSignInMutation();
	const {
		control,
		handleSubmit,
		formState: { errors, isValid, isSubmitted },
	} = useForm<SignInFormValues>({
		defaultValues: {
			email: '',
			password: '',
		},
		resolver: yupResolver(signInFormSchema),
	});

	const closeConfirmModal = () => {
		setIsConfirmModalOpen(false);
		setPendingValues(null);
	};

	const signIn = async (values: SignInFormValues) => {
		try {
			const response = await signInRequestFn(values).unwrap();

			dispatch(userActions.setUser(response.user));
			dispatch(
				userActions.setAccessToken({ accessToken: response.accessToken })
			);

			toast.success('Вы успешно авторизованы!');

			if (location.state?.from) {
				return navigate(location.state.from);
			}

			navigate('/');
		} catch (error) {
			toast.error(
				getMessageFromError(
					error,
					'Не известная ошибка при авторизации пользователя'
				)
			);
		}
	};

	const submitHandler: SubmitHandler<SignInFormValues> = (values) => {
		setPendingValues(values);
		setIsConfirmModalOpen(true);
	};

	const handleConfirmSignIn = async () => {
		if (!pendingValues) {
			return;
		}

		setIsConfirmModalOpen(false);
		await signIn(pendingValues);
		setPendingValues(null);
	};

	return (
		<Container component='main' maxWidth='xs'>
			<Box
				sx={{
					marginTop: 8,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}>
				<Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
					<LockOutlinedIcon />
				</Avatar>
				<Typography component='h1' variant='h5'>
					Sign In
				</Typography>
				<Box
					component='form'
					onSubmit={handleSubmit(submitHandler)}
					noValidate
					sx={{ my: 1 }}>
					<Controller
						name='email'
						control={control}
						render={({ field }) => (
							<TextField
								margin='normal'
								label='Email Address'
								type='email'
								fullWidth
								required
								autoComplete='email'
								error={!!errors.email?.message}
								helperText={errors.email?.message}
								{...field}
							/>
						)}
					/>
					<Controller
						name='password'
						control={control}
						render={({ field }) => (
							<TextField
								label='Password'
								type='password'
								error={!!errors.password?.message}
								helperText={errors.password?.message}
								margin='normal'
								fullWidth
								required
								{...field}
							/>
						)}
					/>

					<LoadingButton
						type='submit'
						disabled={(isSubmitted && !isValid) || isSignInLoading}
						loading={isSignInLoading}
						fullWidth
						variant='contained'
						sx={{ mt: 3, mb: 2 }}>
						Sign IN
					</LoadingButton>
					<Box display='flex' justifyContent='center' flexGrow={1}>
						<Link component={RouterLink} to='/signup'>
							SIGN UP
						</Link>
					</Box>
				</Box>
			</Box>
			<Modal isOpen={isConfirmModalOpen} onClose={closeConfirmModal}>
				<Typography component='h2' variant='h6' sx={{ mb: 2 }}>
					Вы любите собак?
				</Typography>
				<Box display='flex' gap={1.5} justifyContent='flex-end'>
					<LoadingButton
						variant='contained'
						onClick={handleConfirmSignIn}
						loading={isSignInLoading}>
						Да
					</LoadingButton>
					<Button
						variant='outlined'
						onClick={closeConfirmModal}
						disabled={isSignInLoading}>
						Нет
					</Button>
				</Box>
			</Modal>
		</Container>
	);
};
