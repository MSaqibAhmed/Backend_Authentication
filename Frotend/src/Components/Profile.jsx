import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      console.log("No user id found");
      return;
    }
    axios.get(`http://localhost:9027/auth/profile/${userId}`).then((res) => {
        setUser(res.data.user);
      }).catch((err) => {
        console.log("Failed to fetch user profile", err);
      });
  }, []);
  if (!user) {
    return <p className="text-center mt-10">Loading...</p>;
  }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-center text-gray-800">
          {user.username}
        </h2>
        <p className="text-center text-gray-500 mt-2">
          {user.email}
        </p>
      </div>
    </div>
  );
}
