import { useEffect, useState } from "react";
import * as api from "../api/userApi";

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    const res = await api.getUsers();
    setUsers(res.data);
    setLoading(false);
  };

  const addUser = async data => {
    await api.createUser(data);
    fetchUsers();
  };

  const editUser = async (id, data) => {
    await api.updateUser(id, data);
    fetchUsers();
  };

  const removeUser = async id => {
    await api.deleteUser(id);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, loading, addUser, editUser, removeUser };
};

export default useUsers;
