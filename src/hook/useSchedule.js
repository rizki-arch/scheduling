import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { get, post, put } from "utils/apiQuery";
import { setScheduling } from 'redux/scheduling/scheduling';
import { useDispatch } from 'react-redux';

export const useSchedule= (params) => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const { 
    data: schedule = [], 
    isLoading, 
    error,
    refetch 
  } = useQuery({
    queryKey: ['schedule', params],
    queryFn: () => get(params),
    staleTime: 1000 * 30,
    cacheTime: 1000 * 60 * 5,
  });

  // CREATE Mutation
  const createMutation = useMutation({
    mutationFn: ({path, data}) => post(path, data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['schedule'] });
      dispatch(setScheduling(res));
      queryClient.prefetchQuery({
        queryKey: ['schedule', `/api/schedule/${res}`],
        queryFn: async () => get(`/api/schedule/${res}`),
      });
    },
  });

  // UPDATE Mutation
  const updateMutation = useMutation({
    mutationFn: ({path, data}) => put(path, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['schedule'] });

      queryClient.setQueryData(['schedule'], (old) => ({
        ...old,
        ...data
      }));
    },
  });

  const prefetchSchedule = (params) => {
    queryClient.prefetchQuery({
      queryKey: ['schedule', params],
      queryFn: () => get(params),
      staleTime: 1000 * 30,
    });
  };

  return {
    schedule,
    isLoading,
    error,
    refetch,
    createSchedule: createMutation.mutateAsync,
    isCreating: createMutation.isLoading,
    updateSchedule: updateMutation.mutateAsync,
    isUpdating: updateMutation.isLoading,
    prefetchSchedule,
  };
}; 