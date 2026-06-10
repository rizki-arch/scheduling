import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from "react";
import { get } from "utils/apiQuery";

export const useProfession= (serviceId) => {
  const queryClient = useQueryClient();

  const { 
    data: profession = [], 
    isLoading, 
    error,
    refetch 
  } = useQuery({
    queryKey: ['profession', serviceId],
    queryFn: () => get(`/api/mutuapps/professions/${serviceId}`),
    enabled: !!serviceId,
    staleTime: 1000 * 30,
    cacheTime: 1000 * 60 * 5,
  });


  const prefetchProfession = useCallback((serviceId) => {
    queryClient.prefetchQuery({
      queryKey: ['profession', serviceId],
      queryFn: () => get(`/api/mutuapps/professions/${serviceId}`),
      staleTime: 1000 * 30,
    });
  }, [queryClient]);

  return {
    profession,
    isLoading,
    error,
    refetch,
    prefetchProfession,
  };
};