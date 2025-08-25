export const fetchTasks = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return [
    { id: 1, title: "Buy groceries", completed: false },
    { id: 2, title: "Walk the dog", completed: true },
    { id: 3, title: "Read a book", completed: false },
    { id: 4, title: "Write interview notes", completed: false },
  ];
};

export const addTask = () => {
  return "Added successfully";
};
