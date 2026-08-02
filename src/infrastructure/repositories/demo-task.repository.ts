import type { Task } from '../../domain/entities/task.entity.js';
import type {
  CreateTaskData,
  TaskRepository,
  UpdateTaskData,
} from '../../domain/repositories/task.repository.js';

export class DemoTaskRepository implements TaskRepository {
  private tasks: Task[] = [
    {
        id: 1,
        title: "Готовая демо-задача",
        description: "Создана автоматически",
        isCompleted: false,
        createdAt: new Date()
    }

  ];
  private nextId = 2;




  async findAll(): Promise<Task[]> {
    return [...this.tasks];
  }

  // Внутри класса DemoTaskRepository добавьте этот метод:
async findCompleted(): Promise<Task[]> {
  return this.tasks.filter((task) => task.isCompleted);
}

  async findById(id: number): Promise<Task | null> {
    return this.tasks.find((task) => task.id === id) ?? null;
  }

  async create(data: CreateTaskData): Promise<Task> {
    const task: Task = {
      id: this.nextId++,
      title: data.title,
      description: data.description ?? '',
      isCompleted: false,
      createdAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }

  async update(id: number, data: UpdateTaskData): Promise<Task | null> {
    const task = await this.findById(id);
    if (!task) {
      return null;
    }
    if (data.title !== undefined) {
      task.title = data.title;
    }
    if (data.description !== undefined) {
      task.description = data.description;
    }
    if (data.isCompleted !== undefined) {
      task.isCompleted = data.isCompleted;
    }
    return task;
  }

  async delete(id: number): Promise<boolean> {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);
    if (taskIndex === -1) {
      return false;
    }
    this.tasks.splice(taskIndex, 1);
    return true;
  }
}
