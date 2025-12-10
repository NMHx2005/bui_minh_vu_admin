/**
 * Course API
 */

import { axiosClient } from './axiosClient';
import type { Course, CreateCourseDto, UpdateCourseDto } from '../types';
import type { Class } from '../types/class';

export const courseApi = {
    /**
     * Lấy danh sách tất cả courses
     */
    getAllCourses: async (): Promise<Course[]> => {
        const response = await axiosClient.get('/courses');
        return response.data;
    },

    /**
     * Lấy course theo ID
     */
    getCourseById: async (id: number): Promise<Course> => {
        const response = await axiosClient.get(`/courses/${id}`);
        return response.data;
    },

    /**
     * Lấy tất cả classes của một course (View Class Of Course)
     */
    getClassesByCourseId: async (courseId: number): Promise<Class[]> => {
        const response = await axiosClient.get(`/classes?courseId=${courseId}`);
        return response.data;
    },

    /**
     * Tạo course mới
     */
    createCourse: async (courseData: CreateCourseDto): Promise<Course> => {
        const response = await axiosClient.post('/courses', courseData);
        return response.data;
    },

    /**
     * Cập nhật course
     */
    updateCourse: async (id: number, courseData: UpdateCourseDto): Promise<Course> => {
        const response = await axiosClient.put(`/courses/${id}`, courseData);
        return response.data;
    },

    /**
     * Xóa course
     */
    deleteCourse: async (id: number): Promise<void> => {
        await axiosClient.delete(`/courses/${id}`);
    },
};

