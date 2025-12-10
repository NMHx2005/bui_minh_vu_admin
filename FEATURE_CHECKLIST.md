# Feature Checklist - Admin Panel

## ✅ [FE] CRUD Session

### Create (Tạo mới)
- ✅ Form thêm bài học với các loại:
  - ✅ Video: URL video, thời lượng (phút:giây)
  - ✅ Tài liệu: Link tài liệu hoặc upload file, thời lượng (phút)
  - ✅ Quiz: Câu hỏi, 4 câu trả lời, đáp án đúng
  - ✅ Bài tập: Yêu cầu bài tập, thời lượng (phút)
- ✅ Validation form
- ✅ API integration: `sessionApi.createSession()`

### Read (Đọc/Xem)
- ✅ Hiển thị danh sách bài học trong bảng
- ✅ Tìm kiếm bài học (theo title, description)
- ✅ Hiển thị thông tin: STT, Bài học, Khóa học, Loại, Thời lượng, Trạng thái
- ✅ API integration: `sessionApi.getAllSessions()`
- ✅ API integration: `sessionApi.getSessionsByCourseId()`

### Update (Cập nhật)
- ✅ Form chỉnh sửa bài học
- ✅ Load dữ liệu vào form khi edit
- ✅ Cập nhật theo loại bài học (video/document/quiz/assignment)
- ✅ API integration: `sessionApi.updateSession()`
- ✅ API integration: `sessionApi.patchSession()`

### Delete (Xóa)
- ✅ Button xóa với confirmation dialog
- ✅ Xóa bài học từ API
- ✅ Reload danh sách sau khi xóa
- ✅ API integration: `sessionApi.deleteSession()`
- ✅ Error handling

## ✅ [FE] View Class Of Course

- ✅ Button "Xem lớp" trong Courses page
- ✅ Modal hiển thị danh sách lớp học của khóa học
- ✅ Hiển thị thông tin lớp: Tên, Mã lớp, Số học viên, Giảng viên, Phòng, Lịch học, Thời gian
- ✅ API integration: `classApi.getClassesByCourseId()`
- ✅ API integration: `courseApi.getClassesByCourseId()` (alternative)

## ✅ [BE] CRUD Session trong [BE] Manage Courses

### Backend API Endpoints (json-server)
- ✅ `GET /sessions` - Lấy tất cả sessions
- ✅ `GET /sessions/:id` - Lấy session theo ID
- ✅ `GET /sessions?courseId=:id` - Lấy sessions theo courseId
- ✅ `POST /sessions` - Tạo session mới
- ✅ `PUT /sessions/:id` - Cập nhật toàn bộ session
- ✅ `PATCH /sessions/:id` - Cập nhật một phần session
- ✅ `DELETE /sessions/:id` - Xóa session

### API Client (Axios)
- ✅ `sessionApi.getAllSessions()`
- ✅ `sessionApi.getSessionById()`
- ✅ `sessionApi.getSessionsByCourseId()`
- ✅ `sessionApi.createSession()`
- ✅ `sessionApi.updateSession()`
- ✅ `sessionApi.patchSession()`
- ✅ `sessionApi.deleteSession()`

## ✅ [BE] View Class Of Course trong [BE] Manage Courses

### Backend API Endpoints (json-server)
- ✅ `GET /classes?courseId=:id` - Lấy classes theo courseId

### API Client (Axios)
- ✅ `classApi.getClassesByCourseId()`
- ✅ `courseApi.getClassesByCourseId()`

## 📝 Notes

- Backend sử dụng `json-server` với file `db.json`
- Tất cả API calls sử dụng Axios client với base URL từ environment variable
- Error handling được implement trong axios interceptors
- TypeScript types được định nghĩa đầy đủ trong `src/types/`

## 🔧 Recent Fixes

- ✅ Fixed delete session functionality - added proper error handling and state update
- ✅ Added form fields based on session type (video/document/quiz/assignment)
- ✅ Updated TypeScript types to support new session fields

