export interface Course {
  id: number;
  name: string;
  description: string;
  instructor: string;
  duration: number; // Số giờ
  price: number;
  status: 'active' | 'inactive' | 'draft' | 'published';
  category?: string;
  students?: number;
  weeks?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseDto {
  name: string;
  description: string;
  instructor: string;
  duration: number;
  price: number;
  status?: 'active' | 'inactive' | 'draft';
}

export interface UpdateCourseDto extends Partial<CreateCourseDto> {}

