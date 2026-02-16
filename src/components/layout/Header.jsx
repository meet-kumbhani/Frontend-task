import React from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { images } from "../../assets/js/images";

const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light w-100 px-4">

            <Link to="/" className="navbar-brand d-flex align-items-center">
                <img
                    src={images.logo}
                    alt="Company Logo"
                    className="img-fluid"
                    style={{ height: "40px" }}
                />
            </Link>

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div
                className="collapse navbar-collapse justify-content-between"
                id="navbarSupportedContent"
            >
                <ul className="navbar-nav m-auto gap-4 mb-2 mb-lg-0">
                    <li className="nav-item text-dark">
                        <Link className="nav-link d-flex align-items-center gap-1" to="/">
                            Home <ChevronDown size={16} />
                        </Link>
                    </li>

                    <li className="nav-item text-dark">
                        <Link className="nav-link d-flex align-items-center gap-1" to="/services">
                            Services <ChevronDown size={16} />
                        </Link>
                    </li>

                    <li className="nav-item text-dark">
                        <Link className="nav-link d-flex align-items-center gap-1" to="/about">
                            About Us <ChevronDown size={16} />
                        </Link>
                    </li>

                    <li className="nav-item text-dark">
                        <Link className="nav-link d-flex align-items-center gap-1" to="/book">
                            Book Now <ChevronDown size={16} />
                        </Link>
                    </li>

                    <li className="nav-item text-dark">
                        <Link className="nav-link d-flex align-items-center gap-1" to="/bookings">
                            My Bookings <ChevronDown size={16} />
                        </Link>
                    </li>

                    <li className="nav-item text-dark">
                        <Link className="nav-link d-flex align-items-center gap-1" to="/chat">
                            AI Chat <ChevronDown size={16} />
                        </Link>
                    </li>
                </ul>

                <div className="d-flex align-items-center gap-2">
                    <button to="/login" className="btn btn-secondary px-3 py-2 fs-15">
                        Login
                    </button>
                    <button to="/register" className="btn btn-primary px-3 py-2">
                        Register
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Header;