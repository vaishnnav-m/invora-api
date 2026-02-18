import { controllerMethod } from "../common/ControllerMethod";

export interface ICustomerController {
   create: controllerMethod;
   get: controllerMethod;
   getAll: controllerMethod;
   update: controllerMethod;
   delete: controllerMethod;
}