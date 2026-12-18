export const TASKS = [
    { id: "webApps", title: "Finish level editor", dueDate: "Dec 9", priority: "High", color: "#5a5caf", description: "Make a full level editor that can add at least 4 elements", completed: false },
    { id: "mobile", title: "Finish Mobile APP", dueDate: "Dec 6", priority: "High", color: "#022a4d", description: "finish this app and submit on moodle", completed: true },
    { id: "data", title: "Finish Data Structures", dueDate: "Dec 10", priority: "Medium", color: "#585990", description: "Do all the sorts, study for the quiz", completed: false },
    { id: "console", title: "Finish Console Game", dueDate: "Dec 18", priority: "High", color: "#022a4d", description: "finish game.h, make class ball, put it all together", completed: false },
    { id: "gamet", title: "Finish Game Theory", dueDate: "Dec 14", priority: "Low", color: "#b7b7e1", description: "Meet with team", completed: true },
    { id: "math", title: "Finish Math A5", dueDate: "Dec 15", priority: "Medium", color: "#585990", description: "start with A5", completed: false },
    { id: "teammgm", title: "Finish Team Management", dueDate: "Dec 16", priority: "Low", color: "#b7b7e1", description: "finish the pitch and the essay", completed: true }
]

export function getTask(id) {
    return TASKS.find((task) => task.id === id);
}