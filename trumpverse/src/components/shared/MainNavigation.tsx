import { Link } from "react-router-dom";

const MainNavigation = () => {
    return(
        <div className="container-fluid">
        <nav className="navbar row">
            <ul>
                <li><Link to="/" className="navbar__link">Home</Link></li>
                <li><Link to="admin" className="navbar__link">Admin</Link></li>                
                <li><Link to="platform" className="navbar__link">Platform</Link></li>
            </ul>
        </nav>
        </div>
    )
}

export default MainNavigation