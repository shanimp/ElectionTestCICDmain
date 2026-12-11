import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    useCreateRoleMutation
} from "../Services/api";

function AddRole() {

    const navigate = useNavigate();

    const [
        createRole,
        { isLoading }
    ] = useCreateRoleMutation();

    const [form, setForm] = useState({
        name: "",
        description: ""
    });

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

            await createRole(form).unwrap();

            alert("Role created successfully.");

            navigate("/roles");

        } catch (error) {

            console.error(error);

            alert(
                error?.data?.message ||
                "Failed to create role."
            );
        }
    };

    return (
        <div>

            <div className="page-header">

                <div>
                    <h1>Add Role</h1>
                    <p>Create a new role</p>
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
                            disabled={isLoading}
                        >
                            {isLoading
                                ? "Creating..."
                                : "Create Role"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddRole;