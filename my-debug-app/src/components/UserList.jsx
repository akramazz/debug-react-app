import Profile from "./Profile";

export default function UserList({ users = [] }) {
  if (!users || users.length === 0) {
    return <p>Aucun utilisateur trouvé</p>;
  }

  return (
    <ul>
      {users.map((u) => (
        <Profile key={u.id} name={u.name} age={u.age} />
      ))}
    </ul>
  );
}
