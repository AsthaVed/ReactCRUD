import { useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import useUsers from "../hooks/useUsers";

const Home = () => {
  const { users, addUser, editUser, removeUser } = useUsers();
  const [editingUser, setEditingUser] = useState(null);

  const handleSubmit = async (data) => {
    console.log("onSubmit", data)
    if (editingUser) {
        console.log("Edituser")
      await editUser(editingUser.id, data);
      setEditingUser(null);
    } else {
        console.log("adduser")
      await addUser(data);
    }
  };

  return (
    <>
      <UserForm
        onSubmit={handleSubmit}
        defaultValues={editingUser}
        onCancel={() => setEditingUser(null)}
      />

      <UserList
        users={users}
        onEdit={setEditingUser}
        onDelete={id => {
          if (window.confirm("Are you sure?")) removeUser(id);
        }}
      />
    </>
  );
};

export default Home;
