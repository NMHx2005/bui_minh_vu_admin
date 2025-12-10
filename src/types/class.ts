export interface Class {
  id: number;
  courseId: number;
  name: string;
  code: string;
  startDate: string;
  endDate: string;
  schedule: string;
  maxStudents: number;
  currentStudents: number;
  status: 'active' | 'inactive' | 'completed' | 'cancelled';
  instructor: string;
  room: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClassDto {
  courseId: number;
  name: string;
  code: string;
  startDate: string;
  endDate: string;
  schedule: string;
  maxStudents: number;
  instructor: string;
  room: string;
  status?: 'active' | 'inactive' | 'completed' | 'cancelled';
}

export interface UpdateClassDto extends Partial<CreateClassDto> {}

