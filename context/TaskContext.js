import { createContext, useContext, useState } from "react";
import { TASKS } from "../data/task";

const TaskContext = createContext();
export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(TASKS);          //takes the tasks that already in task.js

    function addTask(newTask) {                         //copies the list and adds one at the end
        const task = { ...newTask, id: String(Date.now()) };
        setTasks([...tasks, task]);
    }

    function updateTask(id, changes) {
        setTasks(tasks.map((task) => task.id === id ? { ...task, ...changes } : task));
    }

    function deleteTask(id) {
        setTasks(tasks.filter((task) => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
    }

    function getTask(id) {
        return tasks.find((task) => task.id === id);
    }

    const value = { tasks, addTask, updateTask, deleteTask, toggleTask, getTask };
    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error("useTasks must be inside a <TaskProvider>");
    }
    return context;
}