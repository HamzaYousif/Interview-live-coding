import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "../utils";
import { BASE_URL } from "../constants";

export const useDeleteTask = () => {
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: (taskId) =>
      apiRequest(`${BASE_URL}${taskId}/`, {
        method: "DELETE",
      }),
  });
};
