import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from "react";
import { get } from "utils/apiQuery";

export const usePosition= (appForm) => {
  const queryClient = useQueryClient();

  const { 
    data: position = [], 
    isLoading, 
    error,
    refetch 
  } = useQuery({
    queryKey: ['position', appForm],
    queryFn: () => get(`/api/mutuapps/position/${appForm}`),
    enabled: !!appForm,
    staleTime: 1000 * 30,
    cacheTime: 1000 * 60 * 5,
  });


  const prefetchPosition = useCallback((appForm) => {
    queryClient.prefetchQuery({
      queryKey: ['position', appForm],
      queryFn: () => get(`/api/mutuapps/position/${appForm}`),
      staleTime: 1000 * 30,
    });
  }, [queryClient]);

  return {
    position,
    isLoading,
    error,
    refetch,
    prefetchPosition,
  };
};