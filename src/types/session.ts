export interface SessionMaterial {
  type: 'pdf' | 'video' | 'link' | 'document';
  name: string;
  url: string;
}

export interface QuizData {
  question: string;
  answers: string[];
  correctAnswer: number;
}

export interface Session {
  id: number;
  courseId: number;
  title: string;
  description: string;
  order: number;
  duration: number; // Phút (tổng)
  durationMinutes?: number; // Giây (cho video)
  videoUrl?: string;
  documentUrl?: string;
  type?: 'video' | 'document';
  status?: 'published' | 'draft';
  materials: SessionMaterial[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateSessionDto {
  courseId: number;
  title: string;
  description: string;
  order: number;
  duration: number;
  durationMinutes?: number;
  videoUrl?: string;
  documentUrl?: string;
  type?: 'video' | 'document';
  status?: 'published' | 'draft';
  materials?: SessionMaterial[];
}

export interface UpdateSessionDto extends Partial<CreateSessionDto> {}

