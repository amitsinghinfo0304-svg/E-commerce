import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { IconBag, IconLogout, IconStore, IconUser } from "./Icons";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <div className="announcement-track">
          <span>Complimentary shipping on orders over $75</span>
          <span className="sep">•</span>
          <span>Cash on Delivery available nationwide</span>
          <span className="sep">•</span>
          <span>14-day effortless returns &amp; exchanges</span>
          <span className="sep">•</span>
          <span>Complimentary shipping on orders over $75</span>
          <span className="sep">•</span>
          <span>Cash on Delivery available nationwide</span>
          <span className="sep">•</span>
          <span>14-day effortless returns &amp; exchanges</span>
        </div>
      </div>

      <div className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">S</span>
            <span className="brand-text">ShopEase</span>
          </Link>

          <nav className="nav-links">
            {user ? (
              <>
                <NavLink to="/" end className="nav-item">
                  <IconStore />
                  <span className="nav-label">Catalogue</span>
                </NavLink>

                <NavLink to="/cart" className="nav-item nav-cart">
                  <IconBag />
                  <span className="nav-label">Bag</span>
                  {count > 0 && <span className="cart-badge">{count}</span>}
                </NavLink>

                <span className="hello" title={user.email}>
                  <IconUser />
                  <span className="hello-name">{user.name}</span>
                </span>

                <button
                  className="btn btn-outline btn-sm"
                  onClick={handleLogout}
                  title="Log out"
                >
                  <IconLogout />
                  <span className="logout-text">Log out</span>
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="nav-item">Log in</NavLink>
                <NavLink to="/signup" className="btn btn-sm">Create Account</NavLink>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}