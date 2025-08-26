import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "../utils";
import { BASE_URL } from "../constants";

export const useGetTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: async () => apiRequest(BASE_URL),
    retry: 1,
    refetchOnWindowFocus: false,
  });
};
