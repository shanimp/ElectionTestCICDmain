import { Link } from "react-router-dom";

function RoleCard({ role }) {

    return (
        <div className="card">

            <div className="role-icon">
                {role.name?.charAt(0).toUpperCase()}
            </div>

            <h3>{role.name}</h3>

            <p>
                Role ID: {role.id}
            </p>

            <div className="card-actions">

                <Link
                    to={`/roles/edit/${role.id}`}
                    className="btn btn-edit"
                >
                    Edit
                </Link>

            </div>

        </div>
    );
}

export default RoleCard;