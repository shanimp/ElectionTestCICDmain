import { Link } from "react-router-dom";
import { useGetRolesQuery } from "../Services/api";
import RoleCard from "../Components/RoleCard";

function Roles() {

    const {
        data: roles,
        isLoading,
        error
    } = useGetRolesQuery();

    if (isLoading) {
        return <div>Loading roles...</div>;
    }

    if (error) {
        return (
            <div className="error-box">
                Failed to load roles.
            </div>
        );
    }

    return (
        <div>

            <div className="page-header">

                <div>
                    <h1>Roles</h1>
                    <p>Manage system roles</p>
                </div>

                <Link
                    to="/roles/add"
                    className="btn btn-primary"
                >
                    + Add Role
                </Link>

            </div>

            <div className="card-grid">

                {roles?.length === 0 && (
                    <p>No roles found.</p>
                )}

                {roles?.map((role) => (
                    <RoleCard
                        key={role.id}
                        role={role}
                    />
                ))}

            </div>

        </div>
    );
}

export default Roles;