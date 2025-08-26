import { useMutation } from "@tanstack/react-query";

export const useDeleteTask = (taskId) => {
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 800));
        return `Task with ID: ${taskId} was deleted successfully`;
      } catch (error) {
        throw new Error(error.message);
      }
    },
  });
};
