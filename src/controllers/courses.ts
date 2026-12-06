import type {Request, Response} from "express";
import {Status} from "../constants/index.js";
import type {RequestWithBody, RequestWithParams, RequestWithParamsAndBody} from "../types/index.js";
import {
    createCourse as createCourseService,
    deleteCourse as deleteCourseService,
    getCoursesById as getCoursesByIdService,
    updateCourse as updateCourseService,
    getCourses as getCoursesService,
} from "../services/courses.js";
import {
    CourseBodySchema,
    type CourseBodySchemaType,
    CourseParamsSchema,
    type CourseParamsSchemaType,
} from "../schemas/courses.js";

export const getCourses = (req: Request, res: Response) => {
    const courses = getCoursesService();
    res.status(Status.OK).json(courses);
};
export const getCoursesById = (req: RequestWithParams<CourseParamsSchemaType>, res: Response) => {
    const params = CourseParamsSchema.safeParse(req.params);

    if (!params.success) {
        return res.status(Status.BAD_REQUEST).json({message: params.error.issues});
    }
    const course = getCoursesByIdService(params.data.id);
    if (!course) {
        return res.status(Status.NOT_FOUND).json({message: "Course not found"});
    }
    res.status(Status.OK).json(course);
};
export const createCourse = (req: RequestWithBody<CourseBodySchemaType>, res: Response) => {
    const body = CourseBodySchema.safeParse(req.body);
    if (!body.success) {
        return res.status(Status.BAD_REQUEST).json({message: body.error.issues});
    }

    const createdCourse = createCourseService(body.data.name);
    res.status(Status.CREATED).json(createdCourse);
};
export const updateCourse = (
    req: RequestWithParamsAndBody<CourseParamsSchemaType, CourseBodySchemaType>,
    res: Response,
) => {
    const params = CourseParamsSchema.safeParse(req.params);

    if (!params.success) {
        return res.status(Status.BAD_REQUEST).json({message: params.error.issues});
    }

    const body = CourseBodySchema.safeParse(req.body);
    if (!body.success) {
        return res.status(Status.BAD_REQUEST).json({message: body.error.issues});
    }
    const updatedCourse = updateCourseService({id: params.data.id, name: body.data.name});
    if (!updatedCourse) {
        return res.status(Status.NOT_FOUND).json({message: "Course not found"});
    }
    res.status(Status.OK).json(updatedCourse);
};
export const deleteCourse = (req: RequestWithParams<CourseParamsSchemaType>, res: Response) => {
    const params = CourseParamsSchema.safeParse(req.params);

    if (!params.success) {
        return res.status(Status.BAD_REQUEST).json({message: params.error.issues});
    }
    const deletedCourse = deleteCourseService(params.data.id);
    if (!deletedCourse) {
        return res.status(Status.NOT_FOUND).json({message: "Course not found"});
    }
    res.status(Status.NO_CONTENT).send();
};
