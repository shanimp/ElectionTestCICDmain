import { Link } from "react-router-dom";
import { useGetUsersQuery } from "../Services/api";
import UserCard from "../Components/UserCards";

function Users() {
    const {
        data: users,
        error,
        isLoading,
        isFetching
    } = useGetUsersQuery();

    if (isLoading) {
        return <div className="loading">Loading users...</div>;
    }

    if (error) {
        console.error("Users API error:", error);

        return (
            <div className="error-box">
                <h3>Failed to load users</h3>
                <p>Make sure your ASP.NET Core API is running.</p>
            </div>
        );
    }

    return (
        <div>

            <div className="page-header">

                <div>
                    <h1>Users</h1>
                    <p>Manage system users</p>
                </div>

                <Link
                    to="/users/add"
                    className="btn btn-primary"
                >
                    + Add User
                </Link>

            </div>

            {isFetching && (
                <p>Refreshing users...</p>
            )}

            <div className="card-grid">

                {users?.length === 0 && (
                    <p>No users found.</p>
                )}

                {users?.map((user) => (
                    <UserCard
                        key={user.id}
                        user={user}
                    />
                ))}

            </div>

        </div>
    );
}

export default Users;