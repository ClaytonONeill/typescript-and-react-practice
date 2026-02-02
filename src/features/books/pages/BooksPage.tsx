// Modules
import { useState, useEffect } from "react";

// Services
import { getBooksData } from "../api/books.api";

// Types
import type { BookData } from "../api/books.schema";

const BooksPage = () => {
  const [loading, setLoading] = useState<string | boolean>(false);
  const [error, setError] = useState(false);
  const [books, setBooks] = useState<BookData[]>([]);

  useEffect(() => {
    console.log("are we fetching?");
    const abortController = new AbortController();
    const getBooks = async () => {
      try {
        const activitiesData = await getBooksData(abortController.signal);
        if (!abortController.signal.aborted) setBooks(activitiesData);
      } catch (err: any) {
        if (!abortController.signal.aborted) setError(err.toString());
      } finally {
        if (!abortController.signal.aborted) setLoading(false);
      }
    };

    getBooks();

    return () => {
      abortController.abort("Books page unmounted");
    };
  }, []);

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1 style={{ color: "red" }}>{error}</h1>;

  return (
    <>
      <h1>Books Page</h1>
      <div>
        {books.map(({ id, title, author, genre, description }) => (
          <div key={id}>
            <h3>{title}</h3>
            <h4>{author}</h4>
            <h5>{genre}</h5>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default BooksPage;
