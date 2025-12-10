import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiBook, FiUser, FiSettings, FiBarChart2 } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar glass">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        <div className="logo-icon">
                            <FiBook />
                        </div>
                        <span className="logo-text">EDU-PULSE</span>
                    </Link>

                    {user && (
                        <div className="navbar-menu">
                            <Link
                                to={isAdmin() ? '/admin/dashboard' : '/student/dashboard'}
                                className="nav-link"
                            >
                                <FiBarChart2 />
                                <span>Dashboard</span>
                            </Link>

                            {!isAdmin() && (
                                <Link to="/student/courses" className="nav-link">
                                    <FiBook />
                                    <span>Courses</span>
                                </Link>
                            )}

                            <div className="navbar-user">
                                <div className="user-avatar">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="user-dropdown">
                                    <div className="dropdown-content glass">
                                        <div className="user-info">
                                            <div className="user-name">{user.name}</div>
                                            <div className="user-email">{user.email}</div>
                                            <div className="user-role badge badge-primary">
                                                {user.role}
                                            </div>
                                        </div>
                                        <div className="dropdown-divider"></div>
                                        <button onClick={handleLogout} className="dropdown-item">
                                            <FiLogOut />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
