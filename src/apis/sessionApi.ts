/**
 * Session API - CRUD Operations
 */

import { axiosClient } from './axiosClient';
import type { Session, CreateSessionDto, UpdateSessionDto } from '../types';

export const sessionApi = {
    /**
     * Lấy tất cả sessions
     */
    getAllSessions: async (): Promise<Session[]> => {
        const response = await axiosClient.get('/sessions');
        return response.data;
    },

    /**
     * Lấy session theo ID
     */
    getSessionById: async (id: number): Promise<Session> => {
        const response = await axiosClient.get(`/sessions/${id}`);
        return response.data;
    },

    /**
     * Lấy tất cả sessions của một course
     */
    getSessionsByCourseId: async (courseId: number): Promise<Session[]> => {
        const response = await axiosClient.get(`/sessions?courseId=${courseId}`);
        return response.data;
    },

    /**
     * Tạo session mới
     */
    createSession: async (sessionData: CreateSessionDto): Promise<Session> => {
        const response = await axiosClient.post('/sessions', sessionData);
        return response.data;
    },

    /**
     * Cập nhật session (PUT - toàn bộ)
     */
    updateSession: async (id: number, sessionData: UpdateSessionDto): Promise<Session> => {
        const response = await axiosClient.put(`/sessions/${id}`, sessionData);
        return response.data;
    },

    /**
     * Cập nhật một phần session (PATCH)
     */
    patchSession: async (id: number, sessionData: Partial<UpdateSessionDto>): Promise<Session> => {
        const response = await axiosClient.patch(`/sessions/${id}`, sessionData);
        return response.data;
    },

    /**
     * Xóa session
     */
    deleteSession: async (id: number): Promise<void> => {
        await axiosClient.delete(`/sessions/${id}`);
    },
};

