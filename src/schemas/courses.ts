import {z} from "zod";

export const CourseParamsSchema = z.object({id: z.coerce.number<number>().int().positive()});
export const CourseBodySchema = z.object({name: z.string().trim().min(1).max(50)});

export type CourseParamsSchemaType = z.infer<typeof CourseParamsSchema>;
export type CourseBodySchemaType = z.infer<typeof CourseBodySchema>;
