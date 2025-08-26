import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "../utils";
import { BASE_URL } from "../constants";

export const useAddTask = () => {
  return useMutation({
    mutationKey: ["tasks"],
    mutationFn: (newTaskTitle) =>
      apiRequest(BASE_URL, {
        method: "POST",
        body: JSON.stringify({ title: newTaskTitle }),
        headers: { "Content-Type": "application/json" },
      }),
  });
};
