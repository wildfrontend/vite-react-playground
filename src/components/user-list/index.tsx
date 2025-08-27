import React, { useEffect, useMemo, useState } from 'react';

type User = {
  id: number;
  name: string;
};

const IncrementButton = () => {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>Increment: {count}</button>
  );
};

const UserListItem = React.memo(({ user }: { user: User }) => {
  return <li>{user.name}</li>;
});
UserListItem.displayName = 'UserItem';

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users.map((u: any) => ({ id: u.id, name: u.username })));
      });
  }, []);

  return (
    <div>
      <h2>User List</h2>
      <IncrementButton />
      <ul>
        {users.map((user: User) => (
          <UserListItem key={user.id} user={user} />
        ))}
      </ul>
    </div>
  );
};

export default UserList;
