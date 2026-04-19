import { ButtonHTMLAttributes, FC } from 'react';
import classNames from 'classnames';
import s from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: FC<ButtonProps> = ({
	className,
	type = 'button',
	...props
}) => {
	return (
		<button
			type={type}
			className={classNames(s.button, className)}
			{...props}
		/>
	);
};
