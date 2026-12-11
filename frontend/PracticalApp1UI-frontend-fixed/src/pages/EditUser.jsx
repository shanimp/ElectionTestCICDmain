import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  useGetUserQuery,
  useUpdateUserMutation,
  useGetRolesQuery,
} from "../Services/api";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading: userLoading,
    isError: userError,
  } = useGetUserQuery(id);

  const { data: roles, isLoading: rolesLoading } = useGetRolesQuery();

  const [updateUser, { isLoading: updating }] = useUpdateUserMutation();

  const [form, setForm] = useState({
    name: "",
    roleId: "",
    isActive: true,
  });

  // Load the existing user's information
  useEffect(() => {
    if (user) {
      setForm({
        name: user.name ?? "",
        roleId: user.roleId ?? "",
        isActive: user.isActive ?? true,
      });
    }
  }, [user]);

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
      await updateUser({
        id,
        name: form.name,
        roleId: form.roleId,
        isActive: form.isActive,
      }).unwrap();

      alert("User updated successfully.");
      navigate("/users");
    } catch (error) {
      console.error("Update user error:", error);

      alert(error?.data?.message || "Failed to update user.");
    }
  };

  if (userLoading || rolesLoading) {
    return <div className="loading">Loading user information...</div>;
  }

  if (userError || !user) {
    return <div className="error-box">Unable to load user information.</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Edit User</h1>
          <p>Update user information</p>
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

            {roles?.map((role) => (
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
              disabled={updating}
            >
              {updating ? "Updating..." : "Update User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditUser;
