import { Link } from "react-router-dom";

const AdminNavigation = () => {
    return(
        <div className="container-fluid">
        <nav className="admin-navbar row">
            <ul>
                <li><Link to="register" className="navbar__link" id="admin-navbar">Register</Link></li>
                <li><Link to="update" className="navbar__link" id="admin-navbar">Edit post</Link></li>
            </ul>
        </nav>
        </div>
    )
}

export default AdminNavigation;