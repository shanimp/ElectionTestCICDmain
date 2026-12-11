import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    useGetRoleQuery,
    useUpdateRoleMutation
} from "../Services/api";

function EditRole() {

    const { id } = useParams();
    const navigate = useNavigate();

    const {
        data: role,
        isLoading
    } = useGetRoleQuery(id);

    const [
        updateRole,
        { isLoading: updating }
    ] = useUpdateRoleMutation();

    const [form, setForm] = useState({
        name: "",
        description: ""
    });

    useEffect(() => {

        if (role) {

            setForm({
                name: role.name,
                description: role.description
            });

        }

    }, [role]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateRole({
                id,
                ...form
            }).unwrap();

            alert("Role updated successfully.");

            navigate("/roles");

        } catch (error) {

            console.error(error);

            alert(
                error?.data?.message ||
                "Failed to update role."
            );
        }
    };

    if (isLoading) {
        return (
            <div className="loading">
                Loading role...
            </div>
        );
    }

    if (!role) {
        return (
            <div className="error-box">
                Role not found.
            </div>
        );
    }

    return (
        <div>

            <div className="page-header">

                <div>
                    <h1>Edit Role</h1>
                    <p>Update role information</p>
                </div>

            </div>

            <div className="form-container">

                <form
                    className="form-card"
                    onSubmit={handleSubmit}
                >

                    <label>
                        Role Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <label>
                        Description
                    </label>

                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows="4"
                    />

                    <div className="form-actions">

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() =>
                                navigate("/roles")
                            }
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={updating}
                        >
                            {updating
                                ? "Updating..."
                                : "Update Role"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditRole;