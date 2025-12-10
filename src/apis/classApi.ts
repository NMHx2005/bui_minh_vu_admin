/**
 * Class API
 */

import { axiosClient } from './axiosClient';
import type { Class, CreateClassDto, UpdateClassDto } from '../types';

export const classApi = {
    /**
     * Lấy tất cả classes
     */
    getAllClasses: async (): Promise<Class[]> => {
        const response = await axiosClient.get('/classes');
        return response.data;
    },

    /**
     * Lấy class theo ID
     */
    getClassById: async (id: number): Promise<Class> => {
        const response = await axiosClient.get(`/classes/${id}`);
        return response.data;
    },

    /**
     * Lấy tất cả classes của một course (View Class Of Course - Alternative)
     */
    getClassesByCourseId: async (courseId: number): Promise<Class[]> => {
        const response = await axiosClient.get(`/classes?courseId=${courseId}`);
        return response.data;
    },

    /**
     * Tạo class mới
     */
    createClass: async (classData: CreateClassDto): Promise<Class> => {
        const response = await axiosClient.post('/classes', classData);
        return response.data;
    },

    /**
     * Cập nhật class
     */
    updateClass: async (id: number, classData: UpdateClassDto): Promise<Class> => {
        const response = await axiosClient.put(`/classes/${id}`, classData);
        return response.data;
    },

    /**
     * Xóa class
     */
    deleteClass: async (id: number): Promise<void> => {
        await axiosClient.delete(`/classes/${id}`);
    },
};

