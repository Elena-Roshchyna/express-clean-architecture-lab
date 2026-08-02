import { Router } from 'express';
import { CreateTaskUseCase } from '../../application/use-cases/create-task.use-case.js';
import { DeleteTaskUseCase } from '../../application/use-cases/delete-task.use-case.js';
import { GetAllTasksUseCase } from '../../application/use-cases/get-all-tasks.use-case.js';
import { GetCompletedTasksUseCase } from '../../application/use-cases/get-completed-tasks.use-case.js';
import { GetTaskByIdUseCase } from '../../application/use-cases/get-task-by-id.use-case.js';
import { UpdateTaskUseCase } from '../../application/use-cases/update-task.use-case.js';

import { DemoTaskRepository } from '../../infrastructure/repositories/demo-task.repository.js';

import { TasksController } from '../controllers/tasks.controller.js';

import { requireJsonMiddleware } from '../middlewares/require-json.middleware.js';

const repository = new DemoTaskRepository();

const controller = new TasksController(
  new GetAllTasksUseCase(repository),
  new GetTaskByIdUseCase(repository),
  new CreateTaskUseCase(repository),
  new UpdateTaskUseCase(repository),
  new DeleteTaskUseCase(repository),
  new GetCompletedTasksUseCase(repository),
);

export const tasksRouter = Router();

tasksRouter.get('/', controller.findAll);
tasksRouter.get('/completed', controller.findCompleted);

tasksRouter.get('/:id', controller.findOne);

tasksRouter.post('/', requireJsonMiddleware, controller.create);
tasksRouter.patch('/:id', requireJsonMiddleware, controller.update);

tasksRouter.delete('/:id', controller.remove);
