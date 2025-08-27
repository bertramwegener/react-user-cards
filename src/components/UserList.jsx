import UserCard from "./UserCard";

function UserList({ users, onDelete }) {
  return (
    <section className="grid">
      {users.map(user => (
        //Keys hjælper med at identificere hvilke elementer der er blevet ændret, tilføjet eller fjernet i en liste, hvilket forbedrer ydeevnen ved rendering i React.
        <UserCard user={user} key={user.id} onDelete={onDelete} />
      ))}
    </section>
  );
}

export default UserList;
