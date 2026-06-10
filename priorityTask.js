import Task from "./task.js";

export default class PriorityTask extends Task {
    constructor(title, description, priority, dueDate) {
        super(title, description, "pending", priority);
        this.dueDate = dueDate ? new Date(dueDate) : null;
    }
}