import {
    getCourses as getCoursesRepository,
    getCoursesById as getCoursesByIdRepository,
    createCourse as createCourseRepository,
    updateCourse as updateCourseRepository,
    deleteCourse as deleteCourseRepository,
} from "../repositories/courses.js";

export const getCourses = () => {
    return getCoursesRepository();
};
export const getCoursesById = (id: number) => {
    return getCoursesByIdRepository(id);
};
export const createCourse = (name: string) => {
    return createCourseRepository(name);
};
export const updateCourse = ({id, name}: {id: number; name: string}) => {
    return updateCourseRepository({id, name});
};
export const deleteCourse = (id: number) => {
    return deleteCourseRepository(id);
};
