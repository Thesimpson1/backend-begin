import {pool} from "../config/database.js";
import type {CourseSchemaType} from "../schemas/courses.js";

export const getCourses = async (): Promise<
    CourseSchemaType[]
> => {
    const result = await pool.query<CourseSchemaType>(
        "SELECT * FROM courses",
    );
    return result.rows;
};
export const getCourseById = async (
    id: number,
): Promise<CourseSchemaType | null> => {
    const result = await pool.query<CourseSchemaType>(
        `SELECT * FROM courses WHERE id=$1`,
        [id],
    );

    return result.rows[0] ?? null;
};
export const createCourse = async (
    name: string,
): Promise<CourseSchemaType | null> => {
    const result = await pool.query<CourseSchemaType>(
        `INSERT INTO courses (name) values ($1) returning *`,
        [name],
    );

    return result.rows[0] ?? null;
};
export const updateCourse = async ({
    id,
    name,
}: {
    id: number;
    name: string;
}): Promise<CourseSchemaType | null> => {
    const result = await pool.query<CourseSchemaType>(
        `UPDATE courses SET name=$2 WHERE id=$1 RETURNING *`,
        [id, name],
    );

    return result.rows[0] ?? null;
};
export const deleteCourse = async (
    id: number,
): Promise<CourseSchemaType | null> => {
    const result = await pool.query<CourseSchemaType>(
        `DELETE from courses where id=$1 RETURNING *`,
        [id],
    );

    return result.rows[0] ?? null;
};
