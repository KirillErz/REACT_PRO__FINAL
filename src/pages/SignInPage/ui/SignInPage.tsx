import { WithProtection } from '../../../features/auth';
import { SignInForm } from '../../../widgets/SignInForm';

export const SignInPage = WithProtection(() => {
	return <SignInForm />;
});
