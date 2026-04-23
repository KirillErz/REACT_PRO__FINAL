import { ChangeEvent, memo, useCallback } from 'react';
import { useSort } from '../../model/useSort';

const SortComponent = () => {
	const { sort, setSort, sortParams } = useSort();

	const handleSortSelect = useCallback(
		(e: ChangeEvent<HTMLSelectElement>) => {
			const newSort = e.target.value as Sort;
			setSort(newSort);
		},
		[setSort]
	);

	return (
		<select value={sort} onChange={handleSortSelect}>
			{sortParams.map((p) => (
				<option key={p.title} value={p.value}>
					{p.title}
				</option>
			))}
		</select>
	);
};

export const Sort = memo(SortComponent);
