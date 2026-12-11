import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./Components/Layout";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";

import Roles from "./pages/Roles";
import AddRole from "./pages/AddRole";
import EditRole from "./pages/EditRole";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>

                <Route
                    index
                    element={<Navigate to="/dashboard" replace />}
                />

                <Route
                    path="dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="users"
                    element={<Users />}
                />

                <Route
                    path="users/add"
                    element={<AddUser />}
                />

                <Route
                    path="users/edit/:id"
                    element={<EditUser />}
                />

                <Route
                    path="roles"
                    element={<Roles />}
                />

                <Route
                    path="roles/add"
                    element={<AddRole />}
                />

                <Route
                    path="roles/edit/:id"
                    element={<EditRole />}
                />

            </Route>
        </Routes>
    );
}

export default App;