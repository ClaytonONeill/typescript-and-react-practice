// Modules
import { useEffect, useState } from "react";

// Types
import type { Dog } from "../types/dogs.types";

// Services
import { fetchDogData } from "../api/dogs.api";

const DogsPage = () => {
  const [loading, setLoading] = useState(true);
  const [dogImage, setDogImage] = useState<Dog>("");

  useEffect(() => {
    const abortController = new AbortController();
    const fetchDog = async () => {
      try {
        const data = await fetchDogData(abortController.signal);
        if (!abortController.signal.aborted) setDogImage(data.message);
      } catch (err: any) {
        console.error(err);
      } finally {
        if (!abortController.signal.aborted) setLoading(false);
      }
    };
    fetchDog();

    return () => {
      abortController.abort("Component unmounted");
    };
  }, []);

  if (loading) return <h1>Loading...</h1>;

  return (
    <>
      <h1>Dogs Page</h1>
      <figure>
        <img
          src={dogImage}
          alt="Picture of a dog"
          style={{ aspectRatio: "1/1", height: "15rem" }}
        ></img>
        <figcaption>Picture of a random dog</figcaption>
      </figure>
    </>
  );
};

export default DogsPage;
