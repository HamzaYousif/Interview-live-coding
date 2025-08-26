import { useMutation } from "@tanstack/react-query";

export const useAddTask = () => {
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: async (newTask) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 800));
        return newTask;
      } catch (error) {
        throw new Error(error.message);
      }
    },
  });
};
