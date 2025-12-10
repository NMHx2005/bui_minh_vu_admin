import { useState, useEffect, useCallback } from 'react';
import { courseApi, classApi } from '../apis';
import type { Course, Class } from '../types';
import { Plus, Edit, Trash2, Search, Users, Clock, Eye } from 'lucide-react';

export default function Courses() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [classes, setClasses] = useState<Class[]>([]);
    const [showClassesModal, setShowClassesModal] = useState(false);
    const loadCourses = useCallback(async () => {
        try {
            setLoading(true);
            const data = await courseApi.getAllCourses();
            setCourses(data);
            setFilteredCourses(data);
        } catch (err) {
            setError('Không thể tải danh sách khóa học');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCourses();
    }, [loadCourses]);

    // Filter courses
    useEffect(() => {
        let filtered = courses;

        // Search filter
        if (searchQuery) {
            filtered = filtered.filter(
                (course) =>
                    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter((course) => course.status === statusFilter);
        }

        setFilteredCourses(filtered);
    }, [searchQuery, statusFilter, courses]);

    const handleViewClasses = async (course: Course) => {
        try {
            setSelectedCourse(course);
            const data = await classApi.getClassesByCourseId(course.id);
            setClasses(data);
            setShowClassesModal(true);
        } catch (err) {
            alert('Không thể tải danh sách lớp học');
            console.error(err);
        }
    };

    const getStatusBadge = (status: string) => {
        if (status === 'published') {
            return (
                <span className="px-3 py-1 bg-[#DCFFE7] text-[#008235] rounded-full text-xs font-medium">
                    Đã xuất bản
                </span>
            );
        } else if (status === 'draft') {
            return (
                <span className="px-3 py-1 bg-[#F3F4F6] text-[#364152] rounded-full text-xs font-medium">
                    Bản nháp
                </span>
            );
        }
        return null;
    };

    const getCategoryColor = (category?: string) => {
        if (category === 'Web Development') return 'bg-[#3B82F6]';
        if (category === 'Design') return 'bg-[#8B5CF6]';
        if (category === 'Data Science') return 'bg-[#10B981]';
        if (category === 'Mobile') return 'bg-[#F59E0B]';
        return 'bg-gray-500';
    };

    const getInitial = (name: string) => {
        return name.charAt(0).toUpperCase();
    };

    const formatPrice = (price: number) => {
        return price.toLocaleString('vi-VN').replace(/,/g, '.');
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#0A0A0A] mb-1">Quản lý khóa học</h1>
                <p className="text-[#4A5568]">Quản lý tất cả khóa học trong hệ thống</p>
            </div>

            {/* Main Container */}
            <div className="bg-white rounded-[14px] shadow-[0_1px_2px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.1)]">
                {/* Search and Create Button Section */}
                <div className="p-5 border-b border-black/10">
                    <div className="flex items-center justify-between gap-4">
                        {/* Search Input */}
                        <div className="relative flex-1 max-w-[448px]">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9AA0A6] w-[18px] h-[18px]" />
                            <input
                                type="text"
                                placeholder="Tìm kiếm khóa học..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-black/10 rounded-[10px] focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                            />
                        </div>

                        {/* Create Button */}
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-[#FF6900] text-white rounded-[10px] hover:bg-[#E55A00] transition-colors text-sm font-medium">
                            <Plus className="w-[18px] h-[18px]" />
                            Tạo khóa học mới
                        </button>
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex gap-2 mt-4">
                        <button
                            onClick={() => setStatusFilter('all')}
                            className={`px-4 py-2 rounded-[10px] font-medium transition-colors text-sm ${statusFilter === 'all'
                                ? 'bg-[#FFEDD4] text-[#CA4500]'
                                : 'bg-[#F3F4F6] text-[#364152] hover:bg-gray-200'
                                }`}
                        >
                            Tất cả
                        </button>
                        <button
                            onClick={() => setStatusFilter('published')}
                            className={`px-4 py-2 rounded-[10px] font-medium transition-colors text-sm ${statusFilter === 'published'
                                ? 'bg-[#FFEDD4] text-[#CA4500]'
                                : 'bg-[#F3F4F6] text-[#364152] hover:bg-gray-200'
                                }`}
                        >
                            Đã xuất bản
                        </button>
                        <button
                            onClick={() => setStatusFilter('draft')}
                            className={`px-4 py-2 rounded-[10px] font-medium transition-colors text-sm ${statusFilter === 'draft'
                                ? 'bg-[#FFEDD4] text-[#CA4500]'
                                : 'bg-[#F3F4F6] text-[#364152] hover:bg-gray-200'
                                }`}
                        >
                            Bản nháp
                        </button>
                    </div>
                </div>

                {error && (
                    <div className="p-4 m-5 bg-red-50 border border-red-200 rounded-lg text-red-700">
                        {error}
                    </div>
                )}

                {/* Course List */}
                <div className="p-5">
                    {loading ? (
                        <div className="text-center py-12 text-gray-500">Đang tải...</div>
                    ) : filteredCourses.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                            Không tìm thấy khóa học nào
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {filteredCourses.map((course) => (
                                <div
                                    key={course.id}
                                    className="border border-black/10 rounded-[14px] p-6 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex gap-6">
                                        {/* Course Icon */}
                                        <div
                                            className={`w-48 h-32 ${getCategoryColor(course.category)} rounded-[10px] flex items-center justify-center text-white text-4xl font-bold shrink-0`}
                                        >
                                            {getInitial(course.name)}
                                        </div>

                                        {/* Course Content */}
                                        <div className="flex-1 flex flex-col">
                                            {/* Header with Title and Status */}
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="flex-1">
                                                    <h3 className="text-lg font-semibold text-[#0A0A0A] mb-1">
                                                        {course.name}
                                                    </h3>
                                                    <p className="text-sm text-[#4A5568]">
                                                        Giảng viên: {course.instructor}
                                                    </p>
                                                </div>
                                                {/* Status Badge */}
                                                <div className="ml-4">{getStatusBadge(course.status)}</div>
                                            </div>

                                            {/* Stats Row */}
                                            <div className="flex items-center gap-6 mb-3 text-sm text-[#4A5568]">
                                                <div className="flex items-center gap-2">
                                                    <Users className="w-4 h-4" />
                                                    <span>{course.students || 0} học viên</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4" />
                                                    <span>{course.weeks || course.duration} tuần</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[#4A5568]">
                                                        ${formatPrice(course.price)} đ
                                                    </span>
                                                </div>
                                                {course.category && (
                                                    <span className="px-3 py-1 bg-[#DBEAFE] text-[#0F47A5] rounded-full text-xs font-medium">
                                                        {course.category}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-2 mt-auto">
                                                <button
                                                    onClick={() => handleViewClasses(course)}
                                                    className="flex items-center gap-2 px-4 py-2.5 border border-black/10 text-[#0A0A0A] rounded-[10px] hover:bg-gray-50 transition-colors text-sm font-medium"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                    Xem lớp
                                                </button>
                                                <button className="flex items-center gap-2 px-4 py-2.5 border border-black/10 text-[#0A0A0A] rounded-[10px] hover:bg-gray-50 transition-colors text-sm font-medium">
                                                    <Edit className="w-4 h-4" />
                                                    Chỉnh sửa
                                                </button>
                                                <button className="flex items-center gap-2 px-4 py-2.5 border border-[#FFC9C9] text-[#E70011] rounded-[10px] hover:bg-[#FFF5F5] transition-colors text-sm font-medium">
                                                    <Trash2 className="w-4 h-4" />
                                                    Xóa
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {filteredCourses.length > 0 && (
                    <div className="px-6 py-6 border-t border-black/10">
                        <p className="text-sm text-[#4A5568]">
                            Hiển thị {filteredCourses.length} khóa học
                        </p>
                    </div>
                )}
            </div>

            {/* Classes Modal */}
            {showClassesModal && selectedCourse && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800">
                                    Danh sách lớp học - {selectedCourse.name}
                                </h2>
                                <p className="text-gray-600 mt-1">Tổng số lớp: {classes.length}</p>
                            </div>
                            <button
                                onClick={() => setShowClassesModal(false)}
                                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                            >
                                ×
                            </button>
                        </div>
                        <div className="p-6">
                            {classes.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    Chưa có lớp học nào cho khóa học này
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {classes.map((classItem) => (
                                        <div
                                            key={classItem.id}
                                            className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                                        >
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-1">
                                                        {classItem.name}
                                                    </h4>
                                                    <p className="text-sm text-gray-500">{classItem.code}</p>
                                                </div>
                                                <span
                                                    className={`px-2 py-1 rounded text-xs font-medium ${classItem.status === 'active'
                                                        ? 'bg-green-100 text-green-700'
                                                        : classItem.status === 'completed'
                                                            ? 'bg-gray-100 text-gray-700'
                                                            : 'bg-red-100 text-red-700'
                                                        }`}
                                                >
                                                    {classItem.status === 'active'
                                                        ? 'Đang hoạt động'
                                                        : classItem.status === 'completed'
                                                            ? 'Đã hoàn thành'
                                                            : 'Đã hủy'}
                                                </span>
                                            </div>
                                            <div className="space-y-2 text-sm">
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <Users className="w-4 h-4" />
                                                    <span>
                                                        {classItem.currentStudents}/{classItem.maxStudents} học viên
                                                    </span>
                                                </div>
                                                <div className="text-gray-600">
                                                    <strong>Giảng viên:</strong> {classItem.instructor}
                                                </div>
                                                <div className="text-gray-600">
                                                    <strong>Phòng:</strong> {classItem.room}
                                                </div>
                                                <div className="text-gray-600">
                                                    <strong>Lịch học:</strong> {classItem.schedule}
                                                </div>
                                                <div className="text-gray-600">
                                                    <strong>Thời gian:</strong>{' '}
                                                    {new Date(classItem.startDate).toLocaleDateString('vi-VN')} -{' '}
                                                    {new Date(classItem.endDate).toLocaleDateString('vi-VN')}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
