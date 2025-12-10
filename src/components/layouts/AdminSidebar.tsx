import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  FileText,
  ClipboardList,
  Clock,
  Calendar,
  Folder,
  UserCircle,
  Settings,
  LogOut
} from 'lucide-react';

export default function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get active menu from current path
  const activeMenu = location.pathname.split('/')[1] || 'dashboard';
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'students', icon: Users, label: 'Quản lý học viên' },
    { id: 'teachers', icon: GraduationCap, label: 'Quản lý giảng viên' },
    { id: 'courses', icon: BookOpen, label: 'Quản lý khóa học' },
    { id: 'lessons', icon: FileText, label: 'Quản lý bài học' },
    { id: 'exams', icon: ClipboardList, label: 'Quản lý đề thi' },
    { id: 'schedule', icon: Clock, label: 'Quản lý ca học' },
    { id: 'timetable', icon: Calendar, label: 'Quản lý thời khóa biểu' },
    { id: 'curriculum', icon: Folder, label: 'Quản lý lộ trình học' },
  ];

  const bottomMenuItems = [
    { id: 'profile', icon: UserCircle, label: 'Hồ sơ' },
    { id: 'settings', icon: Settings, label: 'Cài đặt' },
    { id: 'logout', icon: LogOut, label: 'Đăng xuất' },
  ];

  return (
    <div className="w-72 bg-gradient-to-b from-orange-500 to-orange-600 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
            <GraduationCap className="w-7 h-7 text-orange-500" />
          </div>
          <div>
            <h1 className="text-xl font-bold">LMS Admin</h1>
            <p className="text-sm text-orange-100">Hệ thống quản lý học tập</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;

            return (
              <button
                key={item.id}
                onClick={() => navigate(`/${item.id}`)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                    ? 'bg-white text-orange-600 shadow-lg'
                    : 'text-white hover:bg-orange-400'
                  }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom Menu */}
      <div className="p-3 border-t border-orange-400">
        <div className="space-y-1">
          {bottomMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'logout') {
                    // Handle logout logic here
                    console.log('Logout clicked');
                  } else {
                    navigate(`/${item.id}`);
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                    ? 'bg-white text-orange-600 shadow-lg'
                    : 'text-white hover:bg-orange-400'
                  }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

