import type { Course } from "../types/courses.types";

const mockCourses: Course[] = [
  {
    id: "c1",
    title: "React Basics",
    instructor: "Alice Smith",
    status: "completed",
    createdAt: "2025-01-10T08:00:00Z",
  },
  {
    id: "c2",
    title: "Advanced React",
    instructor: "Bob Johnson",
    status: "ongoing",
    createdAt: "2025-01-15T10:30:00Z",
  },
  {
    id: "c3",
    title: "TypeScript Fundamentals",
    instructor: "Carol Davis",
    status: "upcoming",
    createdAt: "2025-02-01T09:15:00Z",
  },
  {
    id: "c4",
    title: "Node.js Basics",
    instructor: "David Lee",
    status: "completed",
    createdAt: "2025-01-05T11:00:00Z",
  },
  {
    id: "c5",
    title: "Express API Design",
    instructor: "Eve Taylor",
    status: "ongoing",
    createdAt: "2025-01-20T12:45:00Z",
  },
  {
    id: "c6",
    title: "GraphQL Essentials",
    instructor: "Frank Moore",
    status: "upcoming",
    createdAt: "2025-02-03T14:00:00Z",
  },
  {
    id: "c7",
    title: "React Native Intro",
    instructor: "Grace Kim",
    status: "ongoing",
    createdAt: "2025-01-22T09:30:00Z",
  },
  {
    id: "c8",
    title: "CSS Grid & Flexbox",
    instructor: "Henry Walker",
    status: "completed",
    createdAt: "2025-01-08T13:15:00Z",
  },
  {
    id: "c9",
    title: "Tailwind CSS",
    instructor: "Ivy Green",
    status: "upcoming",
    createdAt: "2025-02-05T10:00:00Z",
  },
  {
    id: "c10",
    title: "Testing React Apps",
    instructor: "Jack White",
    status: "completed",
    createdAt: "2025-01-12T15:00:00Z",
  },
  {
    id: "c11",
    title: "Redux Toolkit",
    instructor: "Alice Smith",
    status: "ongoing",
    createdAt: "2025-01-18T08:45:00Z",
  },
  {
    id: "c12",
    title: "Next.js Fundamentals",
    instructor: "Bob Johnson",
    status: "upcoming",
    createdAt: "2025-02-02T09:00:00Z",
  },
  {
    id: "c13",
    title: "Vite & Bundling",
    instructor: "Carol Davis",
    status: "completed",
    createdAt: "2025-01-07T10:30:00Z",
  },
  {
    id: "c14",
    title: "Authentication with JWT",
    instructor: "David Lee",
    status: "ongoing",
    createdAt: "2025-01-25T11:15:00Z",
  },
  {
    id: "c15",
    title: "REST API Design",
    instructor: "Eve Taylor",
    status: "upcoming",
    createdAt: "2025-02-06T12:30:00Z",
  },
  {
    id: "c16",
    title: "MongoDB Basics",
    instructor: "Frank Moore",
    status: "completed",
    createdAt: "2025-01-09T14:45:00Z",
  },
  {
    id: "c17",
    title: "PostgreSQL Advanced Queries",
    instructor: "Grace Kim",
    status: "ongoing",
    createdAt: "2025-01-21T16:00:00Z",
  },
  {
    id: "c18",
    title: "Docker for Developers",
    instructor: "Henry Walker",
    status: "upcoming",
    createdAt: "2025-02-07T09:30:00Z",
  },
  {
    id: "c19",
    title: "Kubernetes Basics",
    instructor: "Ivy Green",
    status: "completed",
    createdAt: "2025-01-06T13:00:00Z",
  },
  {
    id: "c20",
    title: "Serverless with AWS",
    instructor: "Jack White",
    status: "ongoing",
    createdAt: "2025-01-23T10:15:00Z",
  },
  {
    id: "c21",
    title: "Python for Backend",
    instructor: "Alice Smith",
    status: "upcoming",
    createdAt: "2025-02-08T11:45:00Z",
  },
  {
    id: "c22",
    title: "Django Fundamentals",
    instructor: "Bob Johnson",
    status: "completed",
    createdAt: "2025-01-11T12:00:00Z",
  },
  {
    id: "c23",
    title: "Flask Basics",
    instructor: "Carol Davis",
    status: "ongoing",
    createdAt: "2025-01-19T14:00:00Z",
  },
  {
    id: "c24",
    title: "CI/CD Pipelines",
    instructor: "David Lee",
    status: "upcoming",
    createdAt: "2025-02-09T15:30:00Z",
  },
  {
    id: "c25",
    title: "Web Security Fundamentals",
    instructor: "Eve Taylor",
    status: "completed",
    createdAt: "2025-01-13T09:30:00Z",
  },
];

export const fetchCourseData = async (
  signal?: AbortSignal,
): Promise<Course[]> => {
  // const res = await fetch('endpoint', {signal});
  // if (!res.ok) throw new Error('Error fetching courses');
  // const json = await res.json();
  // // Validate response structure with zod here:
  // return json()

  return mockCourses;
};
