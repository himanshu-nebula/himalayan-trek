import { infiniteQueryOptions, useInfiniteQuery } from '@tanstack/react-query';

import { createClient } from '@/utils/supabase/client';
import { QueryConfig } from '@/lib/react-query';
import { Comment, Meta } from '@/types/api';

export const getComments = async ({
  discussionId,
  page = 1,
}: {
  discussionId: string;
  page?: number;
}): Promise<{ data: Comment[]; meta: Meta }> => {
  const supabase = createClient();
  const limit = 10;
  const offset = (page - 1) * limit;

  const { data, error, count } = await supabase
    .from('comments')
    .select('*, author:users(first_name, last_name)', { count: 'exact' })
    .eq('discussion_id', discussionId)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    throw error;
  }

  const formattedData = (data || []).map((c: any) => ({
    id: c.id,
    body: c.body,
    createdAt: c.created_at,
    authorName: c.author ? `${c.author.first_name} ${c.author.last_name}` : 'Unknown',
    authorId: c.author_id,
  })) as any[];

  return { 
    data: formattedData, 
    meta: { 
      page, 
      totalPages: Math.ceil((count || 0) / limit),
      total: count || 0,
    } 
  };
};

export const getInfiniteCommentsQueryOptions = (discussionId: string) => {
  return infiniteQueryOptions({
    queryKey: ['comments', discussionId],
    queryFn: ({ pageParam = 1 }) => {
      return getComments({ discussionId, page: pageParam as number });
    },
    getNextPageParam: (lastPage) => {
      if (lastPage?.meta?.page === lastPage?.meta?.totalPages || lastPage?.meta?.totalPages === 0) return undefined;
      const nextPage = lastPage.meta.page + 1;
      return nextPage;
    },
    initialPageParam: 1,
  });
};

type UseCommentsOptions = {
  discussionId: string;
  page?: number;
  queryConfig?: QueryConfig<typeof getComments>;
};

export const useInfiniteComments = ({ discussionId }: UseCommentsOptions) => {
  return useInfiniteQuery({
    ...getInfiniteCommentsQueryOptions(discussionId),
  });
};