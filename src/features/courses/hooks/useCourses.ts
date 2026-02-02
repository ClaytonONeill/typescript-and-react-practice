// Modules
import { useState, useEffect, useMemo } from "react";

// Types
import type {
  Course,
  CourseStatus,
  CoursesApiResponse,
} from "../types/courses.types";

// Services
import { fetchCourseData } from "../api/courses.api";

export default function useCourses() {
  const [courseData, setCourseData] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Set filter, sort, page state
  const [statusFilter, setStatusFilter] = useState<CourseStatus | null>(null);
  const [instructorFilter, setInstructorFilter] = useState("");

  // Fetch data on mount
  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    const getCourseData = async () => {
      try {
        setLoading(true);
        const data = await fetchCourseData(signal);
        setCourseData(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError("Failed to load course data");
      } finally {
        setLoading(false);
      }
    };

    getCourseData();

    return () => {
      abortController.abort("Courses unmounting");
    };
  }, []);

  const filteredCourseData = useMemo(() => {
    return courseData.filter((course) => {
      if (statusFilter && course.status !== statusFilter) {
        return false;
      }

      if (
        instructorFilter &&
        !course.instructor.toLowerCase().includes(instructorFilter)
      ) {
        return false;
      }
      return true;
    });
  }, [courseData, statusFilter, instructorFilter]);

  // Setup sorting - relies on filtered content

  // Setup pagination - relies on sorted content

  // Setup page cleanup for filter or sorting changes (reset page to 1)

  return {
    courseData: filteredCourseData,
    loading,
    error,
  };
}
