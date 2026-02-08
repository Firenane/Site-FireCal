import { z } from "zod";

export const planSchema = z.enum(["monthly", "9mo", "year"]);
export const codeSchema = z.string().trim().toUpperCase().min(2).max(40).optional();

export const checkoutSchema = z.object({
  planSelected: planSchema,
  code: codeSchema,
  idToken: z.string().min(20)
});
