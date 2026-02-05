import { getUserSchema } from "../schema/user.schema";

const UserList = ({ users, onEdit, onDelete }) => {
    const { fields } = getUserSchema();
  if (!users.length)
    return (
      <p className="text-center text-gray-500 mt-6">
        No users found
      </p>
    );

    
  const thClass =
    "px-4 py-3 text-left text-sm font-semibold text-gray-900";

  const tdClass =
    "px-4 py-3 text-sm text-gray-700 whitespace-nowrap";

  return (
    <div className="overflow-x-auto mt-6">
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            {fields.map(field => (
            <th key={field.name}  className={thClass}>{field.label}</th>
          ))}
            <th className={thClass}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 bg-white">
          {users.map((user) => (
            <tr
              key={user.id}
              className="hover:bg-gray-50 transition"
            >
              {fields.map(field => (
              <td key={field.name} className={tdClass}>
                {user[field.name] || "-"}
              </td>
            ))}

              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(user)}
                    className="px-3 py-1 text-sm rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(user.id)}
                    className="px-3 py-1 text-sm rounded-md bg-red-100 text-red-700 hover:bg-red-200 transition"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
