/**
 * Course Service - Operations for Courses
 * Backward compatibility wrapper
 */

import { courseApi } from '../apis/courseApi';
import type { Course, CreateCourseDto, UpdateCourseDto } from '../types';
import type { Class } from '../types/class';

export const courseService = {
    /**
     * Lấy tất cả courses
     */
    getAll: courseApi.getAllCourses,

    /**
     * Lấy course theo ID
     */
    getById: courseApi.getCourseById,

    /**
     * Lấy tất cả classes của một course
     */
    getClasses: courseApi.getClassesByCourseId,

    /**
     * Tạo course mới
     */
    create: courseApi.createCourse,

    /**
     * Cập nhật course
     */
    update: courseApi.updateCourse,

    /**
     * Xóa course
     */
    delete: courseApi.deleteCourse,
};

// Re-export types
export type { Course, CreateCourseDto, UpdateCourseDto, Class };
