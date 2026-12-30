import { loginSchema } from "../schemas/login.schema";
import type { LoginFormValues } from "../types/login.types";

export function validateLogin(data: unknown) {
  return loginSchema.safeParse(data);
}

export function isValidLogin(data: unknown): data is LoginFormValues {
  return loginSchema.safeParse(data).success;
}
