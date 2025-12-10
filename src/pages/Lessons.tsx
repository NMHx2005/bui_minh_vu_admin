import { useState, useEffect, useCallback } from 'react';
import { sessionApi, courseApi } from '../apis';
import type { Session, Course, CreateSessionDto, UpdateSessionDto } from '../types';
import { Plus, Edit, Trash2, Search, Video, FileText } from 'lucide-react';

export default function Lessons() {
    const [sessions, setSessions] = useState<Session[]>([]);
    const [courses, setCourses] = useState<Course[]>([]);
    const [filteredSessions, setFilteredSessions] = useState<Session[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [editingSession, setEditingSession] = useState<Session | null>(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [sessionToDelete, setSessionToDelete] = useState<Session | null>(null);
    const [formData, setFormData] = useState({
        courseId: 0,
        title: '',
        description: '',
        order: 1,
        duration: 0,
        durationMinutes: 0,
        videoUrl: '',
        documentUrl: '',
        type: 'video' as 'video' | 'document',
        status: 'published' as 'published' | 'draft',
    });

    const loadSessions = useCallback(async () => {
        try {
            setLoading(true);
            const data = await sessionApi.getAllSessions();
            setSessions(data.sort((a, b) => a.order - b.order));
        } catch (err) {
            setError('Không thể tải danh sách bài học');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadCourses = useCallback(async () => {
        try {
            const data = await courseApi.getAllCourses();
            setCourses(data);
        } catch (err) {
            console.error(err);
        }
    }, []);

    useEffect(() => {
        loadSessions();
        loadCourses();
    }, [loadSessions, loadCourses]);

    // Filter sessions
    useEffect(() => {
        let filtered = sessions;

        if (searchQuery) {
            filtered = filtered.filter(
                (session) =>
                    session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    session.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredSessions(filtered);
    }, [searchQuery, sessions]);

    const getCourseName = (courseId: number) => {
        const course = courses.find((c) => c.id === courseId);
        return course?.name || 'N/A';
    };

    const formatDuration = (session: Session) => {
        if (session.type === 'document') {
            return `${session.duration} phút`;
        }
        if (session.durationMinutes) {
            return `${session.duration}:${session.durationMinutes.toString().padStart(2, '0')}`;
        }
        return `${session.duration}:00`;
    };

    const getTypeIcon = (type?: string) => {
        if (type === 'video') {
            return <Video className="w-4 h-4 text-[#E7000B]" />;
        }
        return <FileText className="w-4 h-4 text-[#1550FC]" />;
    };

    const getStatusBadge = (status?: string) => {
        if (status === 'published') {
            return (
                <span className="px-3 py-1 bg-[#DCFCE8] text-[#008235] rounded-full text-xs font-medium">
                    Đã xuất bản
                </span>
            );
        } else if (status === 'draft') {
            return (
                <span className="px-3 py-1 bg-[#F3F4F6] text-[#364A5F] rounded-full text-xs font-medium">
                    Bản nháp
                </span>
            );
        }
        return null;
    };

    const handleEdit = (session: Session) => {
        setEditingSession(session);
        setFormData({
            courseId: session.courseId,
            title: session.title,
            description: session.description,
            order: session.order,
            duration: session.duration,
            durationMinutes: session.durationMinutes || 0,
            videoUrl: session.videoUrl || '',
            documentUrl: session.documentUrl || '',
            type: (session.type === 'video' || session.type === 'document') ? session.type : 'video',
            status: session.status || 'published',
        });
        setShowForm(true);
    };

    const handleDeleteClick = (session: Session) => {
        setSessionToDelete(session);
        setShowDeleteModal(true);
    };

    const handleDeleteConfirm = async () => {
        if (!sessionToDelete) return;
        try {
            setLoading(true);
            console.log('Deleting session with id:', sessionToDelete.id);
            await sessionApi.deleteSession(sessionToDelete.id);
            console.log('Session deleted successfully');
            // Reload sessions after deletion
            await loadSessions();
            // Also update filtered sessions by removing the deleted item
            setFilteredSessions((prev) => prev.filter((session) => session.id !== sessionToDelete.id));
            setShowDeleteModal(false);
            setSessionToDelete(null);
        } catch (err) {
            console.error('Error deleting session:', err);
            const error = err as { response?: { status?: number }; message?: string };
            const errorMessage = error?.response?.status === 404
                ? 'Bài học không tồn tại hoặc đã bị xóa.'
                : error?.message || 'Không thể xóa bài học. Vui lòng thử lại.';
            alert(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteCancel = () => {
        setShowDeleteModal(false);
        setSessionToDelete(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);

            // Build session data based on type
            const sessionData: CreateSessionDto | UpdateSessionDto = {
                courseId: formData.courseId,
                title: formData.title,
                description: formData.description,
                order: formData.order,
                duration: formData.duration,
                type: formData.type,
                status: formData.status,
            };

            // Add type-specific fields
            if (formData.type === 'video') {
                sessionData.videoUrl = formData.videoUrl;
                sessionData.durationMinutes = formData.durationMinutes || 0;
            } else if (formData.type === 'document') {
                sessionData.documentUrl = formData.documentUrl;
            }

            if (editingSession) {
                await sessionApi.updateSession(editingSession.id, sessionData as UpdateSessionDto);
            } else {
                await sessionApi.createSession(sessionData as CreateSessionDto);
            }

            setShowForm(false);
            setEditingSession(null);
            setFormData({
                courseId: 0,
                title: '',
                description: '',
                order: 1,
                duration: 0,
                durationMinutes: 0,
                videoUrl: '',
                documentUrl: '',
                type: 'video',
                status: 'published',
            });
            loadSessions();
        } catch (err) {
            alert('Không thể lưu bài học');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddNew = () => {
        setEditingSession(null);
        setFormData({
            courseId: courses.length > 0 ? courses[0].id : 0,
            title: '',
            description: '',
            order: sessions.length + 1,
            duration: 0,
            durationMinutes: 0,
            videoUrl: '',
            documentUrl: '',
            type: 'video',
            status: 'published',
        });
        setShowForm(true);
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#0A0A0A] mb-1">Quản lý bài học</h1>
                <p className="text-[#4A5568]">Quản lý nội dung bài học trong các khóa học</p>
            </div>

            {/* Search and Add Button Container */}
            <div className="mb-8 bg-white rounded-xl shadow-md border border-black/10">
                <div className="p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex-1 max-w-[448px]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999] w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Tìm kiếm bài học..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-black/10 rounded-[10px] focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm placeholder:text-[#0A0A0A]/50"
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleAddNew}
                        className="flex items-center gap-2 px-4 py-2.5 bg-[#FF6900] text-white rounded-[10px] hover:bg-[#E55A00] transition-colors text-sm font-medium whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" />
                        Thêm bài học
                    </button>
                </div>
            </div>

            {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                </div>
            )}

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {editingSession ? 'Chỉnh sửa bài học' : 'Thêm bài học mới'}
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Khóa học *
                                </label>
                                <select
                                    required
                                    value={formData.courseId}
                                    onChange={(e) =>
                                        setFormData({ ...formData, courseId: parseInt(e.target.value) })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                >
                                    <option value={0}>Chọn khóa học</option>
                                    {courses.map((course) => (
                                        <option key={course.id} value={course.id}>
                                            {course.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tiêu đề bài học *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Mô tả *
                                </label>
                                <textarea
                                    required
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData({ ...formData, description: e.target.value })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    rows={3}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Thứ tự *
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        value={formData.order}
                                        onChange={(e) =>
                                            setFormData({ ...formData, order: parseInt(e.target.value) })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Loại *
                                    </label>
                                    <select
                                        required
                                        value={formData.type}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                type: e.target.value as 'video' | 'document',
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    >
                                        <option value="video">Video</option>
                                        <option value="document">Tài liệu</option>
                                    </select>
                                </div>
                            </div>

                            {/* Video-specific fields */}
                            {formData.type === 'video' && (
                                <>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Thời lượng (phút) *
                                            </label>
                                            <input
                                                type="number"
                                                required
                                                min="0"
                                                value={formData.duration}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })
                                                }
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Giây
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                max="59"
                                                value={formData.durationMinutes}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        durationMinutes: parseInt(e.target.value) || 0,
                                                    })
                                                }
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Video URL *
                                        </label>
                                        <input
                                            type="url"
                                            required
                                            value={formData.videoUrl}
                                            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                                            placeholder="https://example.com/video.mp4"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        />
                                    </div>
                                </>
                            )}

                            {/* Document-specific fields */}
                            {formData.type === 'document' && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Thời lượng (phút) *
                                        </label>
                                        <input
                                            type="number"
                                            required
                                            min="1"
                                            value={formData.duration}
                                            onChange={(e) =>
                                                setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })
                                            }
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Link tài liệu *
                                        </label>
                                        <input
                                            type="url"
                                            required
                                            value={formData.documentUrl}
                                            onChange={(e) => setFormData({ ...formData, documentUrl: e.target.value })}
                                            placeholder="https://example.com/document.pdf"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        />
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Trạng thái *
                                </label>
                                <select
                                    required
                                    value={formData.status}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            status: e.target.value as 'published' | 'draft',
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                >
                                    <option value="published">Đã xuất bản</option>
                                    <option value="draft">Bản nháp</option>
                                </select>
                            </div>

                            <div className="flex gap-2 pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50"
                                >
                                    {loading ? 'Đang lưu...' : editingSession ? 'Cập nhật' : 'Tạo mới'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingSession(null);
                                    }}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                                >
                                    Hủy
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="bg-white rounded-[14px] shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-[#F9FAFB]">
                            <tr>
                                <th className="px-6 py-[14.8px] text-left text-xs font-medium text-[#4A5568] uppercase tracking-wider" style={{ width: '90.7px' }}>
                                    STT
                                </th>
                                <th className="px-6 py-[14.8px] text-left text-xs font-medium text-[#4A5568] uppercase tracking-wider" style={{ width: '293.21px' }}>
                                    Bài học
                                </th>
                                <th className="px-6 py-[14.8px] text-left text-xs font-medium text-[#4A5568] uppercase tracking-wider" style={{ width: '200.8px' }}>
                                    Khóa học
                                </th>
                                <th className="px-6 py-[14.8px] text-left text-xs font-medium text-[#4A5568] uppercase tracking-wider" style={{ width: '142.71px' }}>
                                    Loại
                                </th>
                                <th className="px-6 py-[14.8px] text-left text-xs font-medium text-[#4A5568] uppercase tracking-wider" style={{ width: '150.79px' }}>
                                    Thời lượng
                                </th>
                                <th className="px-6 py-[14.8px] text-left text-xs font-medium text-[#4A5568] uppercase tracking-wider" style={{ width: '182.7px' }}>
                                    Trạng thái
                                </th>
                                <th className="px-6 py-[14.8px] text-right text-xs font-medium text-[#4A5568] uppercase tracking-wider" style={{ width: '155.09px' }}>
                                    Hành động
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {loading ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-[#4A5568]">
                                        Đang tải...
                                    </td>
                                </tr>
                            ) : filteredSessions.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-[#4A5568]">
                                        Không có bài học nào
                                    </td>
                                </tr>
                            ) : (
                                filteredSessions.map((session, index) => (
                                    <tr key={session.id} className="border-b border-black/10">
                                        <td className="px-6 py-5 whitespace-nowrap text-sm text-[#4A5568]">
                                            #{index + 1}
                                        </td>
                                        <td className="px-6 py-5 text-sm">
                                            <div className="font-medium text-[#0A0A0A]">{session.title}</div>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-sm text-[#4A5568]">
                                            {getCourseName(session.courseId)}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                {getTypeIcon(session.type)}
                                                <span className="text-sm text-[#0A0A0A]">
                                                    {session.type === 'video' ? 'Video' : 'Tài liệu'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-sm text-[#4A5568]">
                                            {formatDuration(session)}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            {getStatusBadge(session.status)}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-sm font-medium">
                                            <div className="flex items-center gap-2 justify-end">
                                                <button
                                                    onClick={() => handleEdit(session)}
                                                    className="w-[34px] h-[34px] flex items-center justify-center rounded-[10px] hover:bg-blue-50 transition-colors"
                                                    title="Chỉnh sửa"
                                                >
                                                    <Edit className="w-4 h-4 text-[#1550FC]" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteClick(session)}
                                                    disabled={loading}
                                                    className="w-[34px] h-[34px] flex items-center justify-center rounded-[10px] hover:bg-red-50 transition-colors disabled:opacity-50"
                                                    title="Xóa"
                                                >
                                                    <Trash2 className="w-4 h-4 text-[#E7000B]" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {filteredSessions.length > 0 && (
                    <div className="px-6 py-6 border-t border-black/10 text-sm text-[#4A5568]">
                        Hiển thị {filteredSessions.length} bài học
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && sessionToDelete && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Xác nhận xóa</h3>
                            <p className="text-gray-600 mb-6">
                                Bạn có chắc chắn muốn xóa bài học <strong>"{sessionToDelete.title}"</strong>? Hành động này không thể hoàn tác.
                            </p>
                            <div className="flex gap-3 justify-end">
                                <button
                                    onClick={handleDeleteCancel}
                                    disabled={loading}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleDeleteConfirm}
                                    disabled={loading}
                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
                                >
                                    {loading ? 'Đang xóa...' : 'Xóa'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
