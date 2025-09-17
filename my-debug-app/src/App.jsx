import { useState } from "react";
import UserList from "./components/UserList.jsx"; 
import usersData from "./data/users";

export default function App() {
 
  const [show, setShow] = useState(false);
  const [users, setUsers] = useState([]); // ✅ plus de undefined

  return (
    <div>
      <h1>Annuaire</h1>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <UserList users={users} />}
    </div>
  );
}
