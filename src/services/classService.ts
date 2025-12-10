/**
 * Class Service - Operations for Classes
 * Backward compatibility wrapper
 */

import { classApi } from '../apis/classApi';
import type { Class, CreateClassDto, UpdateClassDto } from '../types';

export const classService = {
    /**
     * Lấy tất cả classes
     */
    getAll: classApi.getAllClasses,

    /**
     * Lấy class theo ID
     */
    getById: classApi.getClassById,

    /**
     * Lấy tất cả classes của một course
     */
    getByCourseId: classApi.getClassesByCourseId,

    /**
     * Tạo class mới
     */
    create: classApi.createClass,

    /**
     * Cập nhật class
     */
    update: classApi.updateClass,

    /**
     * Xóa class
     */
    delete: classApi.deleteClass,
};

// Re-export types
export type { Class, CreateClassDto, UpdateClassDto };
