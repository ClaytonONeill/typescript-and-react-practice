export type CourseStatus = "upcoming" | "ongoing" | "completed";

export interface Course {
  id: string;
  title: string;
  instructor: string;
  status: CourseStatus;
  createdAt: string;
}

export interface CoursesApiResponse {
  data: Course[];
}
