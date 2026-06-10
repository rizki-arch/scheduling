import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSubmission } from "utils/apiQuery";

export const useExpense= () => {
  const queryClient = useQueryClient();

  // CREATE Mutation
  const createMutation = useMutation({
    mutationFn: (data) => postSubmission(`/expenses`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['submission', 'create'] });
    },
  });

  return {
    createSubmission: createMutation.mutateAsync,
    isCreating: createMutation.isLoading,
  };
};