/**
 * Session Service - CRUD operations for Sessions
 * Backward compatibility wrapper
 */

import { sessionApi } from '../apis/sessionApi';
import type { Session, CreateSessionDto, UpdateSessionDto } from '../types';

export const sessionService = {
    /**
     * Lấy tất cả sessions
     */
    getAll: sessionApi.getAllSessions,

    /**
     * Lấy session theo ID
     */
    getById: sessionApi.getSessionById,

    /**
     * Lấy tất cả sessions của một course
     */
    getByCourseId: sessionApi.getSessionsByCourseId,

    /**
     * Tạo session mới
     */
    create: sessionApi.createSession,

    /**
     * Cập nhật session
     */
    update: sessionApi.updateSession,

    /**
     * Cập nhật một phần session
     */
    patch: sessionApi.patchSession,

    /**
     * Xóa session
     */
    delete: sessionApi.deleteSession,
};

// Re-export types
export type { Session, CreateSessionDto, UpdateSessionDto };
