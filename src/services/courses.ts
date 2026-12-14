import {
    getCourses as getCoursesRepository,
    getCourseById as getCourseByIdRepository,
    createCourse as createCourseRepository,
    updateCourse as updateCourseRepository,
    deleteCourse as deleteCourseRepository,
} from "../repositories/courses.js";

export const getCourses = () => {
    return getCoursesRepository();
};
export const getCourseById = (id: number) => {
    return getCourseByIdRepository(id);
};
export const createCourse = (name: string) => {
    return createCourseRepository(name);
};
export const updateCourse = ({
    id,
    name,
}: {
    id: number;
    name: string;
}) => {
    return updateCourseRepository({id, name});
};
export const deleteCourse = (id: number) => {
    return deleteCourseRepository(id);
};
