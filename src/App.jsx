import React, { useEffect, useState } from "react";
import Header from "./Components/Layouts/Header";

const App = () => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAllUsers = async () => {
      try {
        setStatus("pending");
        const res = await fetch("https://dummyjson.com/users");
        if (!res.ok) throw new Error("Failed to load users");
        const data = await res.json();
        setData(data);
        setStatus("success");
        setError(null);
      } catch (error) {
        console.error(error);

        setError("Failed to load users");
        setStatus("error");
      }
    };

    getAllUsers();
  }, []);

  return (
    <main className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-2">All Users</h1>
        <p className="text-muted-foreground">
          Total users:{" "}
          <span className="font-semibold text-foreground">
            {data?.users?.length || 0}
          </span>
        </p>
        <div className="text-center">
          {status === "pending" && <p>Loading users...</p>}
          {status === "error" && <p className="text-red-500">{error}</p>}
        </div>

        {status === "success" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {data.users.map((user) => (
              <div
                key={user.id}
                className="bg-white  rounded-lg border border-gray-200  p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {user.firstName} {user.lastName}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      @{user.username}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Email</p>
                    <p className="text-foreground break-all">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Phone</p>
                    <p className="text-foreground">{user.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default App;
