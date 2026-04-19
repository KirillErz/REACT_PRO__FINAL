import { WithProtection } from '../../../features/auth';
import { SignUpForm } from '../../../widgets/SignUpForm';

export const SignUpPage = WithProtection(() => {
	return <SignUpForm />;
});
