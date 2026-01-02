import { useState } from "react";
import { validateUser, type User } from "./Userutils";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState<"" | "student" | "developer" | "admin">("");
  const [active, setActive] = useState(false);

  const handleAddUser = () => {
    if (!role || !validateUser({ name, role: role as "student" | "developer" | "admin" })) {
      console.log("Invalid input");
      return;
    }

    const newUser: User = {
      id: users.length + 1,
      name,
      role: role as any,
      active
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);

    console.log(" User Added:", newUser);
    console.log(" All Users:", updatedUsers);

    setName("");
    setRole("");
    setActive(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add User Manually</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <select value={role} onChange={(e) => setRole(e.target.value as any)}>
        <option value="">Select Role</option>
        <option value="student">Student</option>
        <option value="developer">Developer</option>
        <option value="admin">Admin</option>
      </select>

      <br /><br />

      <label>
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
        />
        Active
      </label>

      <br /><br />

      <button onClick={handleAddUser}>Add User</button>

      <hr />

      {users.map((u) => (
        <div key={u.id}>
          {u.name} - {u.role} - {u.active ? "Active" : "Inactive"}
        </div>
      ))}
    </div>
  );
}

export default App;
