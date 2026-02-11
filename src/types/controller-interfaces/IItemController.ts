import { controllerMethod } from "../common/ControllerMethod";

export interface IItemController {
   create: controllerMethod;
   get: controllerMethod;
   getAll: controllerMethod;
   update: controllerMethod;
   delete: controllerMethod;
}