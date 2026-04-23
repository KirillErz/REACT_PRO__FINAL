import { FC, InputHTMLAttributes, memo } from 'react';
import classNames from 'classnames';
import s from './Input.module.css';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const InputComponent: FC<InputProps> = ({ className, ...props }) => {
	return <input className={classNames(s.input, className)} {...props} />;
};

export const Input = memo(InputComponent);
