import {z} from "zod";

export const CourseNameSchema = z.string().trim().min(1).max(50);
export const CourseParamsSchema = z.object({id: z.coerce.number<number>().int().positive()});
export const CourseBodySchema = z.object({name: CourseNameSchema});

export const CourseSchema = z.object({
    id: z.number().int().positive(),
    name: CourseNameSchema,
});

export type CourseParamsSchemaType = z.infer<typeof CourseParamsSchema>;
export type CourseBodySchemaType = z.infer<typeof CourseBodySchema>;
export type CourseSchemaType = z.infer<typeof CourseSchema>;
