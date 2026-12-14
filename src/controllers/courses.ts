import type {Request, Response} from "express";
import {Status} from "../constants/index.js";
import type {
    RequestWithBody,
    RequestWithParams,
    RequestWithParamsAndBody,
} from "../types/index.js";
import {
    createCourse as createCourseService,
    deleteCourse as deleteCourseService,
    getCourseById as getCourseByIdService,
    updateCourse as updateCourseService,
    getCourses as getCoursesService,
} from "../services/courses.js";
import {
    CourseBodySchema,
    type CourseBodySchemaType,
    CourseParamsSchema,
    type CourseParamsSchemaType,
} from "../schemas/courses.js";

export const getCourses = async (
    req: Request,
    res: Response,
) => {
    const courses = await getCoursesService();
    res.status(Status.OK).json(courses);
};
export const getCourseById = async (
    req: RequestWithParams<CourseParamsSchemaType>,
    res: Response,
) => {
    const params = CourseParamsSchema.safeParse(req.params);

    if (!params.success) {
        return res
            .status(Status.BAD_REQUEST)
            .json({message: params.error.issues});
    }
    const course = await getCourseByIdService(
        params.data.id,
    );
    if (!course) {
        return res
            .status(Status.NOT_FOUND)
            .json({message: "Course not found"});
    }
    res.status(Status.OK).json(course);
};
export const createCourse = async (
    req: RequestWithBody<CourseBodySchemaType>,
    res: Response,
) => {
    const body = CourseBodySchema.safeParse(req.body);
    if (!body.success) {
        return res
            .status(Status.BAD_REQUEST)
            .json({message: body.error.issues});
    }

    const createdCourse = await createCourseService(
        body.data.name,
    );
    if (!createdCourse) {
        return res
            .status(Status.INTERNAL_SERVER_ERROR)
            .json({message: "Server is not available"});
    }
    res.status(Status.CREATED).json(createdCourse);
};
export const updateCourse = async (
    req: RequestWithParamsAndBody<
        CourseParamsSchemaType,
        CourseBodySchemaType
    >,
    res: Response,
) => {
    const params = CourseParamsSchema.safeParse(req.params);

    if (!params.success) {
        return res
            .status(Status.BAD_REQUEST)
            .json({message: params.error.issues});
    }

    const body = CourseBodySchema.safeParse(req.body);
    if (!body.success) {
        return res
            .status(Status.BAD_REQUEST)
            .json({message: body.error.issues});
    }
    const updatedCourse = await updateCourseService({
        id: params.data.id,
        name: body.data.name,
    });
    if (!updatedCourse) {
        return res
            .status(Status.NOT_FOUND)
            .json({message: "Course not found"});
    }
    res.status(Status.OK).json(updatedCourse);
};
export const deleteCourse = async (
    req: RequestWithParams<CourseParamsSchemaType>,
    res: Response,
) => {
    const params = CourseParamsSchema.safeParse(req.params);

    if (!params.success) {
        return res
            .status(Status.BAD_REQUEST)
            .json({message: params.error.issues});
    }
    const deletedCourse = await deleteCourseService(
        params.data.id,
    );
    if (!deletedCourse) {
        return res
            .status(Status.NOT_FOUND)
            .json({message: "Course not found"});
    }
    res.status(Status.NO_CONTENT).send();
};
