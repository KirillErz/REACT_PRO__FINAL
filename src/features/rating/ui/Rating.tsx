import { memo, useMemo } from 'react';
import { ReactComponent as Star } from '../../../shared/assets/icons/star.svg';

type TRating = {
	rating?: number;
	isEdit?: boolean;
	onChange?: (rating: number) => void;
};

const RatingComponent = ({ rating = 0, isEdit = false, onChange }: TRating) => {
	const stars = useMemo(() => [...Array(5)], []);

	return (
		<div>
			{stars.map((_e, i) => (
				<span key={i} style={{ cursor: isEdit ? 'pointer' : 'default' }}>
					<Star
						onClick={() => onChange?.(i)}
						fill={i <= rating ? 'gold' : 'gray'}
					/>
				</span>
			))}
		</div>
	);
};

export const Rating = memo(RatingComponent);
