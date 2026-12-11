import { NavLink } from "react-router-dom";

const links = [
    { to: "/dashboard", label: "Dashboard", icon: "▦" },
    { to: "/users", label: "Users", icon: "♙" },
    { to: "/roles", label: "Roles", icon: "◇" },
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="logo">
                <span className="logo-mark">E</span>
                <span>Electra<small>Admin portal</small></span>
            </div>
            <div className="nav-caption">Workspace</div>
            <nav aria-label="Main navigation">
                {links.map(({ to, label, icon }) => (
                    <NavLink key={to} to={to} className="nav-link">
                        <span className="nav-icon" aria-hidden="true">{icon}</span>
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="sidebar-footer">
                <strong>Election Management</strong>
                Secure administration workspace
            </div>
        </aside>
    );
}

export default Sidebar;
