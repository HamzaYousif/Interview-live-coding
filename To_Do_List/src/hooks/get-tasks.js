import { useQuery } from "@tanstack/react-query";

export const useTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return [
          {
            id: 1,
            title: "Buy groceries",
            completed: false,
            created_at: "2025-08-25T09:19:55.810800Z",
          },
          {
            id: 2,
            title: "Walk the dog",
            completed: true,
            created_at: "2025-08-23T09:12:22.810800Z",
          },
          {
            id: 3,
            title: "Read a book",
            completed: false,
            created_at: "2025-08-25T09:08:10.810800Z",
          },
          {
            id: 4,
            title: "Write interview notes",
            completed: false,
            created_at: "2025-08-24T09:11:30.810800Z",
          },
        ];
      } catch (error) {
        throw new Error(error.message);
      }
    },
    retry: 1,
  });
};
