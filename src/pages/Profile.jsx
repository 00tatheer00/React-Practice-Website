import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Profile() {
  const { user, updateUser } = useContext(AppContext);
  const [editing, setEditing] = useState(false);
  const [temp, setTemp] = useState(user);

  const saveChanges = () => {
    updateUser(temp);
    setEditing(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-md shadow-sm">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">User Profile</h2>

      {editing ? (
        <>
          <input
            type="text"
            className="border p-2 rounded w-full mb-3"
            value={temp.name}
            onChange={(e) => setTemp({ ...temp, name: e.target.value })}
          />
          <input
            type="email"
            className="border p-2 rounded w-full mb-3"
            value={temp.email}
            onChange={(e) => setTemp({ ...temp, email: e.target.value })}
          />
          <div className="flex justify-end space-x-2">
            <button onClick={saveChanges} className="bg-blue-600 text-white px-4 py-2 rounded">
              Save
            </button>
            <button onClick={() => setEditing(false)} className="bg-gray-200 px-4 py-2 rounded">
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p><strong>Name:</strong> {user.name}</p>
          <p className="mb-3"><strong>Email:</strong> {user.email}</p>
          <button
            onClick={() => setEditing(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit Profile
          </button>
        </>
      )}
    </div>
  );
}
