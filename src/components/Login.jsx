import React, { useState } from "react";

function Login({ setUser }) {
  const [name, setName] = useState("");

  const handleLogin = () => {
    if (!name) {
      alert("Please enter your name ❗");
      return;
    }

    // ✅ SUCCESS ALERT
    alert(`Welcome ${name} 🎉`);

    // ✅ SET USER
    setUser(name);
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          type="text"
          placeholder="Enter name"
          className="border p-2 mb-3 w-full"
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white px-4 py-2 w-full"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;