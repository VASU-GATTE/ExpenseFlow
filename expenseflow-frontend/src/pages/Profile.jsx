import { useEffect, useState } from "react";
import { getCurrentUser } from "../api/Authapi";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (err) {
        console.error("Profile API error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load user profile."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  if (loading) {
    return <p className="text-center mt-5">Loading profile...</p>;
  }

  if (error) {
    return <div className="alert alert-danger m-4">{error}</div>;
  }

  return (
    <div className="container mt-5">
      <h2>My Profile</h2>

      <div className="card p-4 mt-3">
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
      </div>
    </div>
  );
}

export default Profile;