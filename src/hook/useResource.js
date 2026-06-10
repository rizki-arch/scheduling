import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from "react";
import { get } from "utils/apiQuery";

export const useResource= (serviceId) => {
  const queryClient = useQueryClient();

  const { 
    data: resource = [], 
    isLoading, 
    error,
    refetch 
  } = useQuery({
    queryKey: ['resource', serviceId],
    queryFn: async () => {       
        const response = await get(`/api/mutuapps/auditor-available/${serviceId}`);

        return Object.values(response || {});
    },
    enabled: !!serviceId,
    staleTime: 1000 * 30
  });


  const prefetchResource = useCallback((serviceId) => {
    queryClient.prefetchQuery({
      queryKey: ['resource', serviceId],
      queryFn: async () => {
        const response = await get(`/api/mutuapps/auditor-available/${serviceId}`);
        return Object.values(response || {});
      },
      staleTime: 1000 * 30,
    });
  }, [queryClient]);

  return {
    resource,
    isLoading,
    error,
    refetch,
    prefetchResource,
  };
};