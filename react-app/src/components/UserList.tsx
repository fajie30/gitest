import { useUser } from "../hook/useUser";

const UserList = () => {
  const userState = useUser();

  if (userState.state.status === "loading") {
    return <div>Loading...</div>;
  }
  if (userState.state.status === "error") {
    return (
      <>
        <div>Error: {userState.state.message}</div>
        <button onClick={userState.retry}>Retry</button>
      </>
    );
  }
  return (
    <ul>
      {userState.state.users.map((user) => (
        <li key={user.id}>
          {user.name} ({user.email})
        </li>
      ))}
    </ul>
  );
};

export default UserList;
