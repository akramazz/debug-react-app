export default function Profile({ name }) {
  // ❌ BUG: age n'est pas passé
  return (
    <li>
      <h3>{name}</h3>
      <p>Age: {age}</p> {/* ❌ ReferenceError: age n’existe pas */}
    </li>
  );
}
