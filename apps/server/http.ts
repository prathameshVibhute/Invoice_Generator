export type HttpContext = {
  userId: string;
  orgId: string;
};

export type HttpHandler<Input, Output> = (input: Input, context: HttpContext) => Promise<Output>;

export function defineHandler<Input, Output>(handler: HttpHandler<Input, Output>) {
  return handler;
}
