export const isProductLikedByUser = (
	likes: Like[],
	userId: string | undefined
) => likes?.some((like) => like.userId === userId);
