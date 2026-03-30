import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { logout, role } = useAuth();

    return (
        <nav style={{ marginBottom: 20 }}>
            <Link to="/">Orders</Link> |{" "}
            <Link to="/restaurants">Restaurants</Link> |{" "}
            <Link to="/meals">Meals</Link> |{" "}
            <Link to="/coupons">Coupons</Link> |{" "}
            <Link to="/users">Users</Link> |{" "}

            {/* Show role */}
            <span style={{ marginLeft: 10 }}>
                Role: <b>{role}</b>
            </span>

            {/* Logout */}
            <button onClick={logout} style={{ marginLeft: 10 }}>
                Logout
            </button>
        </nav>
    );
}

export default Navbar;