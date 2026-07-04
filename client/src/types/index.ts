

export type Role = "admin" | "employee";


export interface User {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  department?: string;
  designation?: string;
}

export interface Employee {
  id: string;
  fullName: string;
  email: string;
  department: string;
  designation: string;
}

export type TaskStatus = "Pending" | "In Progress" | "Completed";


export type TaskPriority = "Low" | "Medium" | "High";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  startDate: string;
  dueDate: string;
  assignedTo: { id: string; fullName: string; email: string; department?: string } | string;
  createdBy: { id: string; fullName: string; email: string } | string;
  attachment: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  message: string;
  type: "assigned" | "due_soon" | "completed";
  isRead: boolean;
  createdAt: string;
}
