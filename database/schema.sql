CREATE DATABASE IF NOT EXISTS taskmanager;
USE taskmanager;

CREATE TABLE Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullName VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'employee') NOT NULL DEFAULT 'employee',
  department VARCHAR(255) DEFAULT '',
  designation VARCHAR(255) DEFAULT '',
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL
);

CREATE TABLE Tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  priority ENUM('Low', 'Medium', 'High') NOT NULL DEFAULT 'Medium',
  status ENUM('Pending', 'In Progress', 'Completed') NOT NULL DEFAULT 'Pending',
  startDate DATE NOT NULL,
  dueDate DATE NOT NULL,
  attachment VARCHAR(255) DEFAULT '',
  assignedToId INT NOT NULL,
  createdById INT NOT NULL,
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL,
  FOREIGN KEY (assignedToId) REFERENCES Users(id) ON DELETE CASCADE,
  FOREIGN KEY (createdById) REFERENCES Users(id) ON DELETE CASCADE
);

CREATE TABLE Notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  message VARCHAR(255) NOT NULL,
  type ENUM('assigned', 'due_soon', 'completed') NOT NULL,
  isRead BOOLEAN NOT NULL DEFAULT FALSE,
  userId INT NOT NULL,
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL,
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE
);
