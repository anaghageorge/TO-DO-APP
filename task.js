export default class Task {
    constructor(title, description, status = "pending", priority = "low") {
        if (!title || !description) {
            throw new Error("Title and Description required");
        }

        this.id = Date.now();
        this.title = title;
        this.description = description;
        this.status = status;
        this.priority = priority;
    }

    complete() {
        this.status = "completed";
    }
}