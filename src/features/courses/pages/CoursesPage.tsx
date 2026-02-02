// Hooks
import useCourses from "../hooks/useCourses";

export default function CoursesPage() {
  const { courseData, loading, error } = useCourses();

  if (loading) return <h1>{loading}</h1>;
  if (error) {
    return (
      <>
        <h1>{error}</h1>
        <button onClick={() => window.location.reload()}>Retry</button>
      </>
    );
  }

  return (
    <div>
      {courseData.map((course) => (
        <p>{JSON.stringify(course)}</p>
      ))}
    </div>
  );
}
