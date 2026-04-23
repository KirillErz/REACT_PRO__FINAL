import { ButtonHTMLAttributes, FC, memo } from 'react';
import classNames from 'classnames';
import s from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

const ButtonComponent: FC<ButtonProps> = ({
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

export const Button = memo(ButtonComponent);
