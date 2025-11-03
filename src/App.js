import axios from "axios";
import { useState, useEffect } from "react";

const SingleUserAxios = () => {
  const [user, setUser] = useState(null); // stores single user data
  const [loading, setLoading] = useState(true); // shows loading status
  const [error, setError] = useState(""); // stores error message

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users/1") // get user with id = 1
      .then((response) => {
        setUser(response.data); // response.data → actual JSON data
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // run once after mount

  if (loading) return <p>Loading user...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div
      style={{
        backgroundColor: "#f0f8ff",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>Fetched with Axios 👤</h2>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
    </div>
  );
};

export default SingleUserAxios;
