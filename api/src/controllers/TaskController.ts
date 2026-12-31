import { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import Controller from './Controller';
import ValidationService from '../services/ValidationService';
import HttpException from '../errors/HttpException';
import HttpStatusCode from '../responses/HttpStatusCode';
import ServerErrorException from '../errors/ServerErrorException';
import IdInvalidException from '../errors/IdInvalidException';
import NoContentException from '../errors/NoContentException';
import responseCreate from '../responses/ResponseCreate';
import responseOk from '../responses/ResponseOk';
import { TaskInterface } from '../schemas/Task';

class TaskController extends Controller {
  constructor() {
    super('/task');
  }
  protected initRoutes(): void {
    this.router.get(`${this.path}/:filter/:_id`, this.list);
    this.router.get(`${this.path}/:id`, this.findById);
    this.router.post(this.path, this.create);
    this.router.put(`${this.path}/:id`, this.edit);
    this.router.delete(`${this.path}/:id`, this.delete);
  }

  private async list(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const tasks = await Task.find(TaskService.getParamsList(req)).populate('responsible');
      if (users.length) return responseOK(res, users);
      next(new NoContentException());
    } catch (error) {
      next(new ServerErrorException(error));
      // return res.send(new HttpException(HttpStatusCode.INTERNAL_SERVER_ERROR, 'Erro interno servidor'));
    }
  }

  private async findById(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;
      if (ValidationService.validateId(id, next)) return;
      const tasks = await Task.findById(id);
      if (task) return responseOk(res, task);
      next(new NoContentException());
    } catch (error) {
      next(new ServerErrorException(error));
    }
  }
  private async create(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      let task: TaskInterface = req.body;
      TaskService.checkStatusFinished(task);
      task = await Task.create(task);
      task = await Task.findById(task.id).populate('responsible');

      return (responseCreate(res, task));
    } catch (error) {
      next(new ServerErrorException(error));
    }
  }

  private async edit(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;

      if (ValidationService.validateId(id, next)) return;

      let task: TaskInterface = req.body;
      TaskService.checkStatusFinished(task);

      task = await Task.findByIdAndUpdate(id, req.body, { new: true });
      if (task) {
        task = await Task.findById(task.id).populate('responsible');
        return responseOk(res, task);
      }

      next(new NoContentException());
    } catch (error) {
      next(new ServerErrorException(error));
    }
  }

  private async delete(req: Request, res: Response, next: NextFunction): Promise<Response> {
    try {
      const { id } = req.params;

      if (ValidationService.validateId(id, next)) return;

      const task = await Task.findById(id);
      if (task) {
        task.deleteOne();
        return responseOK(res, task);
      }
      next(new NoContentException());
    } catch (error) {
      next(new ServerErrorException(error));
    }
  }
}

export default TaskController;
