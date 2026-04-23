import { FC, memo } from 'react';
import classNames from 'classnames';
import { CircularProgress } from '@mui/material';
import s from './Loader.module.css';

type LoaderProps = {
	size?: number;
	centered?: boolean;
	className?: string;
};

const LoaderComponent: FC<LoaderProps> = ({
	size = 40,
	centered = false,
	className,
}) => {
	return (
		<div
			className={classNames(
				{
					[s.centered]: centered,
				},
				className
			)}>
			<CircularProgress size={size} />
		</div>
	);
};

export const Loader = memo(LoaderComponent);
