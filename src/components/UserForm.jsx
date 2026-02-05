import { useEffect, useState } from "react";
import { getUserSchema } from "../schema/user.schema";
import { validateForm } from "../utils/validateForm";

const UserForm = ({ onSubmit, defaultValues = {}, onCancel }) => {
  const schema = getUserSchema();

  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(defaultValues || {});
  }, [defaultValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData, schema);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("FORM SUBMIT DATA 👉", formData);
      onSubmit(formData);
      setFormData({});
    }
  };

  return (
    <div className="flex justify-center px-4 py-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 pt-0"
      >
        <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
          User Details
        </h2>

        {schema.fields.map((field) => (
          <div key={field.name} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label}
            </label>

            <input
              type={field.type}
              name={field.name}
              value={formData[field.name] || ""}
              onChange={handleChange}
              placeholder={`Enter ${field.label}`}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2
                ${
                  errors[field.name]
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-blue-200"
                }`}
            />

            {errors[field.name] && (
              <p className="text-xs text-red-500 mt-1">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Save
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserForm;
