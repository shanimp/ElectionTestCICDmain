import { Link } from "react-router-dom";
import { useDeleteUserMutation } from "../Services/api";

function UserCard({ user }) {

    const [deleteUser, { isLoading }] =
        useDeleteUserMutation();

    const handleDelete = async () => {

        const confirmed = window.confirm(
            `Delete user "${user.username}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteUser(user.id).unwrap();

            alert("User deleted successfully.");

        } catch (error) {
            console.error(error);
            alert("Failed to delete user.");
        }
    };

    return (
        <div className="card">

            <div className="card-header">

                <div className="avatar">
                    {user.username
                        ?.charAt(0)
                        .toUpperCase()}
                </div>

                <div>
                    <h3>{user.username}</h3>

                    <span
                        className={
                            user.isActive
                                ? "status active"
                                : "status inactive"
                        }
                    >
                        {user.isActive
                            ? "Active"
                            : "Inactive"}
                    </span>
                </div>

            </div>

            <div className="card-body">

                <p>
                    <strong>Name</strong>
                    <br />
                    {user.name}
                </p>

                <p>
                    <strong>Role</strong>
                    <br />
                    {user.roleName}
                </p>

            </div>

            <div className="card-actions">

                <Link
                    to={`/users/edit/${user.id}`}
                    className="btn btn-edit"
                >
                    Edit
                </Link>

                <button
                    className="btn btn-delete"
                    onClick={handleDelete}
                    disabled={isLoading}
                >
                    {isLoading
                        ? "Deleting..."
                        : "Delete"}
                </button>

            </div>

        </div>
    );
}

export default UserCard;