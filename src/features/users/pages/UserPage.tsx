// Modules
import { useState, useEffect } from "react";

// Services
import { fetchRandomUser } from "../api/user.api";

// Types
import type { User } from "../types/user.types";

const UserPage = () => {
  const [loading, setLoading] = useState(true);
  const [randomUsers, setRandomUsers] = useState<User[]>([]);

  useEffect(() => {
    const abortController = new AbortController();
    const getUser = async () => {
      try {
        const user = await fetchRandomUser(abortController.signal);
        if (!abortController.signal.aborted) setRandomUsers(user);
      } catch (err) {
        console.error(err);
      } finally {
        if (!abortController.signal.aborted) setLoading(false);
      }
    };
    getUser();

    return () => {
      abortController.abort("Component unmounted");
    };
  }, []);

  if (loading) return <h1>loading...</h1>;

  return (
    <>
      <h1>User Page</h1>
      {randomUsers.map(({ id, fullName, email, picture }) => (
        <div key={id}>
          <h3>{fullName}</h3>
          <p>{email}</p>
          <img src={picture} alt={`${fullName} profile picture`}></img>
        </div>
      ))}
    </>
  );
};

export default UserPage;
