import { queryOptions, useQuery } from '@tanstack/react-query';

import { createClient } from '@/utils/supabase/client';
import { QueryConfig } from '@/lib/react-query';

export const getUsers = async (): Promise<{ data: any }> => {
  const supabase = createClient();
  const { data, error } = await supabase.from('users').select('*');
  
  if (error) {
    throw error;
  }
  
  return { data };
};

export const getUsersQueryOptions = () => {
  return queryOptions({
    queryKey: ['users'],
    queryFn: getUsers,
  });
};

type UseUsersOptions = {
  queryConfig?: QueryConfig<typeof getUsersQueryOptions>;
};

export const useUsers = ({ queryConfig }: UseUsersOptions = {}) => {
  return useQuery({
    ...getUsersQueryOptions(),
    ...queryConfig,
  });
};