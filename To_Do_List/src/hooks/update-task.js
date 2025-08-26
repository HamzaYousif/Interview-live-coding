import { useMutation } from "@tanstack/react-query";

export const useUpdateTask = () => {
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: async (updatedTask) => {
      try {
        await new Promise((resolve, reject) => setTimeout(reject, 800));

        return { ...updatedTask, completed: !updatedTask.completed };
      } catch (error) {
        throw new Error(error.message);
      }
    },
  });
};
