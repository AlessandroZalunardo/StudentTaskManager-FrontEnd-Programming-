"use client";

import { FormEvent, useEffect, useState } from "react";

// Describes the information stored for each task
type Task = {
  id: number;
  name: string;
  completed: boolean;
};

// Props passed from TaskManager to TaskItem
type TaskItemProps = {
  task: Task;
  completeTask: (id: number) => void;
  deleteTask: (id: number) => void;
};

// Displays one task and its buttons
function TaskItem({ task, completeTask, deleteTask }: TaskItemProps) {
  return (
    <li className={task.completed ? "task completed" : "task"}>
      <span>{task.name}</span>

      <div className="task-buttons">
        <button
          className="complete-button"
          onClick={() => completeTask(task.id)}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button className="delete-button" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

// Handles the task form and stores all tasks
function TaskManager() {
  const [taskName, setTaskName] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Loads saved tasks when the page opens
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    setLoaded(true);
  }, []);

  // Saves tasks whenever the task list changes
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, loaded]);

  // Adds a new task when the form is submitted
  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (taskName.trim() === "") {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      name: taskName,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskName("");
  }

  // Changes a task between completed and incomplete
  function completeTask(id: number) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );

    setTasks(updatedTasks);
  }

  // Removes a selected task
  function deleteTask(id: number) {
    const remainingTasks = tasks.filter((task) => task.id !== id);
    setTasks(remainingTasks);
  }

  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <section className="card">
      <h2>Task Manager</h2>

      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Enter a school task"
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      {tasks.length === 0 ? (
        <p className="message">You have not added any tasks yet.</p>
      ) : (
        <>
          <p className="message">
            You completed {completedTasks} of {tasks.length} tasks.
          </p>

          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                completeTask={completeTask}
                deleteTask={deleteTask}
              />
            ))}
          </ul>
        </>
      )}

      {tasks.length > 0 && completedTasks === tasks.length && (
        <p className="success-message">
          Great job! You completed all your tasks.
        </p>
      )}
    </section>
  );
}

export default function TasksPage() {
  return <TaskManager />;
}