import { useMutation } from "@tanstack/react-query";
import { BASE_URL } from "../constants";
import { apiRequest } from "../utils";

export const useUpdateTask = () => {
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: async (updatedTask) =>
      apiRequest(`${BASE_URL}${updatedTask.id}/`, {
        method: "PUT",
        body: JSON.stringify({ updatedTask }),
        headers: { "Content-Type": "application/json" },
      }),
  });
};
