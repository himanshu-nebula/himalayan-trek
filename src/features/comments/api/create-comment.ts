import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { createClient } from '@/utils/supabase/client';
import { MutationConfig } from '@/lib/react-query';
import { Comment } from '@/types/api';

import { getInfiniteCommentsQueryOptions } from './get-comments';

export const createCommentInputSchema = z.object({
  discussionId: z.string().min(1, 'Required'),
  body: z.string().min(1, 'Required'),
});

export type CreateCommentInput = z.infer<typeof createCommentInputSchema>;

export const createComment = async ({
  data,
}: {
  data: CreateCommentInput;
}): Promise<Comment> => {
  const supabase = createClient();
  const { data: session } = await supabase.auth.getSession();
  
  if (!session.session) {
    throw new Error('Not authenticated');
  }

  const { data: comment, error } = await supabase
    .from('comments')
    .insert({
      discussion_id: data.discussionId,
      body: data.body,
      author_id: session.session.user.id,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return {
    id: comment.id,
    body: comment.body,
    createdAt: comment.created_at,
    authorId: comment.author_id,
  } as any;
};

type UseCreateCommentOptions = {
  discussionId: string;
  mutationConfig?: MutationConfig<typeof createComment>;
};

export const useCreateComment = ({
  mutationConfig,
  discussionId,
}: UseCreateCommentOptions) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getInfiniteCommentsQueryOptions(discussionId).queryKey,
      });
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: createComment,
  });
};