import { FC, InputHTMLAttributes } from 'react';
import classNames from 'classnames';
import s from './Input.module.css';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input: FC<InputProps> = ({ className, ...props }) => {
	return <input className={classNames(s.input, className)} {...props} />;
};
