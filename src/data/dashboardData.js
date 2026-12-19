
export const tasks = [
  {
    id: 1,
    title: "Complete React Dashboard",
    description: "Build the main dashboard interface.",
    priority: "High",
    category: "Development",
    dueDate: "Dec 20, 2026",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Design Login Page",
    description: "Create a responsive login interface.",
    priority: "Medium",
    category: "Design",
    dueDate: "Dec 21, 2026",
    status: "Pending",
  },
  {
    id: 3,
    title: "Study React Hooks",
    description: "Understand useState and useEffect.",
    priority: "High",
    category: "Learning",
    dueDate: "Dec 22, 2026",
    status: "Completed",
  },
  {
    id: 4,
    title: "Update Project README",
    description: "Document project installation and features.",
    priority: "Low",
    category: "Documentation",
    dueDate: "Dec 23, 2026",
    status: "Pending",
  },
];

export const getDashboardStats = (taskList) => {
  return [
    {
      id: 1,
      title: "Total Tasks",
      value: taskList.length,
      description: "All your tasks",
      icon: "▦",
      color: "blue",
    },
    {
      id: 2,
      title: "Completed",
      value: taskList.filter(
        (task) => task.status === "Completed"
      ).length,
      description: "Successfully finished",
      icon: "✓",
      color: "green",
    },
    {
      id: 3,
      title: "In Progress",
      value: taskList.filter(
        (task) => task.status === "In Progress"
      ).length,
      description: "Currently ongoing",
      icon: "◷",
      color: "orange",
    },
    {
      id: 4,
      title: "Pending",
      value: taskList.filter(
        (task) => task.status === "Pending"
      ).length,
      description: "Not started",
      icon: "○",
      color: "purple",
    },
  ];
};
