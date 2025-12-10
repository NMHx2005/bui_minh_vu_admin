# Hướng dẫn Setup và Sử dụng

## Cấu trúc dự án

```
admin_bui_minh_vu_10_12_2025/
├── db.json                    # Database fake data
├── src/
│   ├── api/                   # Backend API (JSON Server)
│   │   ├── server.cjs        # API Server
│   │   ├── courses/          # Course endpoints
│   │   ├── sessions/         # Session endpoints
│   │   └── classes/          # Class endpoints
│   ├── components/           # React components
│   ├── pages/                # Page components
│   ├── services/             # API service layer
│   ├── types/                # TypeScript types
│   └── ...
└── package.json
```

## Cài đặt

```bash
npm install
```

## Chạy dự án

### Chạy cả Backend và Frontend cùng lúc (Khuyến nghị)

```bash
npm run dev:all
```

Lệnh này sẽ chạy:
- **API Server**: `http://localhost:3001`
- **Frontend**: `http://localhost:3000`

### Chạy riêng lẻ

**Chỉ chạy API Server:**
```bash
npm run api
```

**Chỉ chạy Frontend:**
```bash
npm run dev
```

## API Endpoints

### Sessions (CRUD)
- `GET /api/sessions` - Lấy tất cả sessions
- `GET /api/sessions/:id` - Lấy session theo ID
- `GET /api/sessions/course/:courseId` - Lấy sessions của course
- `POST /api/sessions` - Tạo session mới
- `PUT /api/sessions/:id` - Cập nhật session
- `DELETE /api/sessions/:id` - Xóa session

### View Classes of Course
- `GET /api/courses/:id/classes` - Lấy classes của course
- `GET /api/classes/course/:courseId` - Lấy classes của course (alternative)

## Sử dụng trong Code

```typescript
import { sessionService, courseService } from '@/services';

// CRUD Sessions
const sessions = await sessionService.getAll();
const session = await sessionService.getById(1);
const courseSessions = await sessionService.getByCourseId(1);
const newSession = await sessionService.create({...});
await sessionService.update(1, {...});
await sessionService.delete(1);

// View Classes of Course
const classes = await courseService.getClasses(1);
```

## Lưu ý

- Database được lưu trong `db.json` ở root
- API Server chạy trên port 3001
- Frontend chạy trên port 3000
- Sử dụng `npm run dev:all` để chạy cả hai cùng lúc

