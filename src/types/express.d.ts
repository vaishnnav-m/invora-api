import "express-serve-static-core";

export {};

declare module "express-serve-static-core" {
  interface Request {
    auth?: {
      userId?: string;
    };
  }
}
