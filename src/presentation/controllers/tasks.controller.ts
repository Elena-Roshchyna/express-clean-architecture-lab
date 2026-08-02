import type { NextFunction, Request, Response } from 'express';
import { CreateTaskUseCase } from '../../application/use-cases/create-task.use-case.js';
import { DeleteTaskUseCase } from '../../application/use-cases/delete-task.use-case.js';
import { GetAllTasksUseCase } from '../../application/use-cases/get-all-tasks.use-case.js';
import { GetCompletedTasksUseCase } from '../../application/use-cases/get-completed-tasks.use-case.js';
import { GetTaskByIdUseCase } from '../../application/use-cases/get-task-by-id.use-case.js';
import { UpdateTaskUseCase } from '../../application/use-cases/update-task.use-case.js';
import { AppError } from '../../shared/errors/app-error.js';

export class TasksController {
  findCompleted(arg0: string, findCompleted: any) {
    throw new Error('Method not implemented.');
  }
  constructor(
    private readonly getAllTasks: GetAllTasksUseCase,
    private readonly getTaskById: GetTaskByIdUseCase,
    private readonly createTask: CreateTaskUseCase,
    private readonly updateTask: UpdateTaskUseCase,
    private readonly deleteTask: DeleteTaskUseCase,
    private readonly getCompletedTasks: GetCompletedTasksUseCase,
  ) {}

  findAll = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const tasks = await this.getAllTasks.execute();
      res.status(200).json({ 
        requestId: req.requestId,
        requestTime: req.requestTime,
        tasks,
      });
    } catch (error) {
      next(error);
    }
  };

  findOne = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        throw new AppError('ID должен быть положительным целым числом', 400);
      }
      const task = await this.getTaskById.execute(id);
      if (!task) {
        throw new AppError(`Задача с ID ${id} не найдена`, 404);
      }
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  };

  create = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { title, description } = req.body as {
        title?: unknown;
        description?: unknown;
      };
      if (typeof title !== 'string' || title.trim().length < 2) {
        throw new AppError('title должен быть строкой минимум из 2 символов', 400);
      }
      if (description !== undefined && typeof description !== 'string') {
        throw new AppError('description должен быть строкой', 400);
      }
      const task = await this.createTask.execute({
        title: title.trim(),
        description: description?.trim(),
      });
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  };

  update = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        throw new AppError('ID должен быть положительным целым числом', 400);
      }
      const { title, description, isCompleted } = req.body as {
        title?: unknown;
        description?: unknown;
        isCompleted?: unknown;
      };
      if (title !== undefined && (typeof title !== 'string' || title.trim().length < 2)) {
        throw new AppError('title должен быть строкой минимум из 2 символов', 400);
      }
      if (description !== undefined && typeof description !== 'string') {
        throw new AppError('description должен быть строкой', 400);
      }
      if (isCompleted !== undefined && typeof isCompleted !== 'boolean') {
        throw new AppError('isCompleted должен быть boolean', 400);
      }
      const task = await this.updateTask.execute(id, {
        title: typeof title === 'string' ? title.trim() : undefined,
        description:
          typeof description === 'string' ? description.trim() : undefined,
        isCompleted:
          typeof isCompleted === 'boolean' ? isCompleted : undefined,
      });
      if (!task) {
        throw new AppError(`Задача с ID ${id} не найдена`, 404);
      }
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  };

  remove = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        throw new AppError('ID должен быть положительным целым числом', 400);
      }
      const deleted = await this.deleteTask.execute(id);
      if (!deleted) {
        throw new AppError(`Задача с ID ${id} не найдена`, 404);
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
