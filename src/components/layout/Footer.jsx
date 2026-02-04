import React from "react";
import googlePlay from "../../assets/images/google-play-badge.png";
import appStore from "../../assets/images/appStore.png";

const Footer = () => {
    return (
        <footer className="footer-wrapper">
            <div className="container py-5">
                <div className="row gy-4 align-items-start">
                    <div className="col-lg-8">
                        <div className="row gy-4">
                            <div className="col-6 col-md-3">
                                <h6 className="footer-title">Product</h6>
                                <ul className="footer-list">
                                    <li>Features</li>
                                    <li>Pricing</li>
                                    <li>Case studies</li>
                                    <li>Reviews</li>
                                    <li>Updates</li>
                                </ul>
                            </div>

                            <div className="col-6 col-md-3">
                                <h6 className="footer-title">Support</h6>
                                <ul className="footer-list">
                                    <li>Getting started</li>
                                    <li>Help center</li>
                                    <li>Server status</li>
                                    <li>Report a bug</li>
                                    <li>Chat support</li>
                                </ul>
                            </div>

                            <div className="col-6 col-md-3">
                                <h6 className="footer-title">For Provider</h6>
                                <ul className="footer-list">
                                    <li>About</li>
                                    <li>Contact us</li>
                                    <li>Careers</li>
                                    <li>Faq's</li>
                                    <li>Blog</li>
                                </ul>
                            </div>

                            <div className="col-6 col-md-3">
                                <h6 className="footer-title">Support</h6>
                                <ul className="footer-list">
                                    <li>Getting started</li>
                                    <li>Help center</li>
                                    <li>Other Products</li>
                                    <li>Report a bug</li>
                                    <li>Chat support</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="subscribe-box">
                            <h6>SignUp For Subscription</h6>
                            <input
                                type="email"
                                placeholder="Enter Email Address"
                                className="form-control my-3"
                            />
                            <button className="btn subscribe-btn w-100 text-white">
                                Subscribe
                            </button>

                            <div className="store-buttons mt-4">
                                <a href="#" class="store-btn">
                                    <img src={appStore} alt="App Store" />
                                </a>
                                <a href="#" class="store-btn">
                                    <img src={googlePlay} alt="Google Play" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Icons */}
                <div className="social-icons mt-4">
                    <span className="icon fb">
                        <i className="bi bi-facebook" />
                    </span>
                    <span className="icon ig">
                        <i className="bi bi-instagram" />
                    </span>
                    <span className="icon x">
                        <i className="bi bi-x" />
                    </span>
                    <span className="icon wa">
                        <i className="bi bi-whatsapp" />
                    </span>
                    <span className="icon yt">
                        <i className="bi bi-youtube" />
                    </span>
                    <span className="icon ln">
                        <i className="bi bi-linkedin" />
                    </span>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom mt-4 pt-3">
                    <p className="mb-0">
                        Copyright © 2025 - All Rights Reserved SalonWala
                    </p>
                    <div>
                        <a href="/">Terms and Conditions</a> |{" "}
                        <a href="/">Privacy Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;