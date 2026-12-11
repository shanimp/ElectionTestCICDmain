import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCreateUserMutation, useGetRolesQuery } from "../Services/api";

function AddUser() {
  const navigate = useNavigate();

  const [createUser, { isLoading }] = useCreateUserMutation();

  const { data: roles, isLoading: rolesLoading } = useGetRolesQuery();

  const [form, setForm] = useState({
    name: "",
    roleId: "",
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "roleId"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.roleId) {
      alert("Please select a role.");
      return;
    }

    try {
      await createUser({
        name: form.name,
        roleId: form.roleId,
        isActive: form.isActive,
      }).unwrap();

      alert("User created successfully.");
      navigate("/users");
    } catch (error) {
      console.error("Create user error:", error);

      alert(error?.data?.message || "Failed to create user.");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Add User</h1>
          <p>Create a new system user</p>
        </div>
      </div>

      <div className="form-container">
        <form className="form-card" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="roleId">Role</label>
          <select
            id="roleId"
            name="roleId"
            value={form.roleId}
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>

            {!rolesLoading &&
              roles?.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
          </select>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  isActive: e.target.checked,
                }))
              }
            />
            Active
          </label>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/users")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading || rolesLoading}
            >
              {isLoading ? "Creating..." : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
