import { Link } from "react-router-dom";
import { useGetUsersQuery, useGetRolesQuery } from "../Services/api";

function Dashboard() {
    const { data: users, isLoading: usersLoading, error: usersError } = useGetUsersQuery();
    const { data: roles, isLoading: rolesLoading, error: rolesError } = useGetRolesQuery();
    const activeUsers = users?.filter((user) => user.isActive).length ?? 0;

    return (
        <section>
            <header className="page-header">
                <div>
                    <div className="eyebrow">Overview</div>
                    <h1>Dashboard</h1>
                    <p>Welcome back. Here's what's happening in your workspace.</p>
                </div>
                <Link to="/users/add" className="btn btn-primary">＋ Add user</Link>
            </header>

            {usersError && <div className="error-box" role="alert">Could not load users. Check that the API is running, then refresh.</div>}
            {rolesError && <div className="error-box" role="alert">Could not load roles. Check that the API is running, then refresh.</div>}

            <div className="dashboard-grid" aria-label="System statistics">
                <article className="dashboard-card">
                    <div className="dashboard-icon" aria-hidden="true">♙</div>
                    <div><h3>Total users</h3><strong>{usersLoading ? "—" : users?.length ?? 0}</strong></div>
                </article>
                <article className="dashboard-card">
                    <div className="dashboard-icon" aria-hidden="true">✓</div>
                    <div><h3>Active users</h3><strong>{usersLoading ? "—" : activeUsers}</strong></div>
                </article>
                <article className="dashboard-card">
                    <div className="dashboard-icon" aria-hidden="true">◇</div>
                    <div><h3>System roles</h3><strong>{rolesLoading ? "—" : roles?.length ?? 0}</strong></div>
                </article>
            </div>

            <section className="welcome-card">
                <div className="eyebrow">Your workspace</div>
                <h2>Manage your team with confidence.</h2>
                <p>Use the shortcuts below to manage system users and permissions. Keep account details and role assignments up to date from one place.</p>
                <div className="quick-links">
                    <Link to="/users" className="btn btn-primary">Manage users <span aria-hidden="true">→</span></Link>
                    <Link to="/roles" className="btn btn-secondary">View roles <span aria-hidden="true">→</span></Link>
                </div>
            </section>
        </section>
    );
}

export default Dashboard;
