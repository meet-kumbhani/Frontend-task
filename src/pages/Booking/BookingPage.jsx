import { Calendar, CirclePercent, Component, Languages, Mail, MapPin, Phone } from "lucide-react";
import React, { useState, useEffect } from "react";
import { bookingService } from "../../services/api";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const BookingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const serviceFromState = location.state?.service;

    const [formData, setFormData] = useState({
        userId: "123",
        serviceId: serviceFromState?.id || "1",
        date: "",
        time: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        whom: "Myself",
        stylist: "Any Stylist",
        gender: "Female",
        serviceType: serviceFromState?.category || "Hair Color",
        category: "Normal",
        message: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!serviceFromState) {
            toast.info("Please select a service first.");
        }
    }, [serviceFromState]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.date || !formData.time) {
            toast.error("Please select both date and time.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await bookingService.create({
                userId: formData.userId,
                serviceId: formData.serviceId,
                date: formData.date,
                time: formData.time,
                serviceName: serviceFromState?.name || "Glamora Hair Studio",
                price: serviceFromState?.price || "1,499",
                duration: serviceFromState?.duration || 1
            });

            // The mock now returns { success: true, message: "Booking confirmed" }
            if (response.data.success) {
                toast.success(response.data.message);
                setTimeout(() => navigate("/bookings"), 2000);
            }
        } catch (error) {
            console.error("Booking Error:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="contact-wrapper">
            <div className="container">
                <div className="salon-card mb-4">
                    <div className="d-flex justify-content-between gap-3 align-items-center">
                        <div className="d-flex justify-content-between gap-3 align-items-center">
                            <div className="sallon-img">
                                <img src={serviceFromState?.image || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"} alt="Salon" className="" />
                            </div>
                            <div>
                                <div className="rating">
                                    ⭐⭐⭐⭐⭐ <span>{serviceFromState?.rating || "4.9"} (255 reviews)</span>
                                </div>
                                <h5 className="salon-name">
                                    {serviceFromState?.name || "Glamora Hair Studio"}
                                    <span className="verified"> ✔</span>
                                    <span className="premium"> 💛</span>
                                </h5>
                                <p className="salon-desc">
                                    Professional beauty services at your fingertips.
                                </p>
                                <div className="meta">
                                    <span><Component size={15} /> {serviceFromState?.category || "Salon Industry"}</span>
                                    <span><Calendar size={15} /> Member Since 19 Aug 2023</span>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex gap-5 align-items-start">
                            <div>
                                <div className="info-line">
                                    <p className="mb-1"><Mail size={15} /> Email</p>
                                    <p className="mb-0 text-muted">Glamxxxxxx@example.com</p>
                                </div>
                                <div className="info-line">
                                    <p className="mb-1"><Languages size={15} /> Language Known</p>
                                    <p className="mb-0 text-muted">English, Arabic, French</p>
                                </div>
                            </div>
                            <div>
                                <div className="info-line">
                                    <p className="mb-1"><Phone size={15} /> Phone Number</p>
                                    <p className="mb-0 text-muted">+1 888 8XX XXXX</p>
                                </div>
                                <div className="info-line">
                                    <p className="mb-1"><MapPin size={15} /> Address</p>
                                    <p className="mb-0 text-muted">{serviceFromState?.location || "Texas, USA"}</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <button className="view-btn w-100"><Calendar size={15} /> View Salon</button>
                            <div className="social-icons mt-4">
                                <span className="icon fb"><i className="bi bi-facebook" /></span>
                                <span className="icon ig"><i className="bi bi-instagram" /></span>
                                <span className="icon x"><i className="bi bi-x" /></span>
                                <span className="icon wa"><i className="bi bi-whatsapp" /></span>
                                <span className="icon yt"><i className="bi bi-youtube" /></span>
                                <span className="icon ln"><i className="bi bi-linkedin" /></span>
                            </div>
                        </div>
                    </div>
                </div>

                <h1 className="contact-title fw-semibold mb-3 text-start">Book an Appointment</h1>
                <p className="contact-subtitle text-start">
                    Ready to take the first step toward your makeover? Fill out the
                    form below, and our beauty wizards will work their magic to find
                    your perfect look.
                </p>

                <div className="contact-card">
                    <form className="row g-4" onSubmit={handleSubmit}>
                        <div className="col-md-3">
                            <label>First Name</label>
                            <input type="text" name="firstName" placeholder="Enter First Name" value={formData.firstName} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-3">
                            <label>Last Name</label>
                            <input type="text" name="lastName" placeholder="Enter Last Name" value={formData.lastName} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-3">
                            <label>Email</label>
                            <input type="email" name="email" placeholder="Enter your Email" value={formData.email} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-3">
                            <label>Phone</label>
                            <input type="text" name="phone" placeholder="Enter Phone Number" value={formData.phone} onChange={handleInputChange} required />
                        </div>
                        <div className="col-12">
                            <label>Choose Whom</label>
                            <select name="whom" value={formData.whom} onChange={handleInputChange}>
                                <option value="Myself">Myself</option>
                                <option value="Friend">Friend</option>
                                <option value="Family">Family Member</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label>Choose Stylist</label>
                            <select name="stylist" value={formData.stylist} onChange={handleInputChange}>
                                <option value="Any Stylist">Any Stylist</option>
                                <option value="John Doe">John Doe</option>
                                <option value="Jane Smith">Jane Smith</option>
                                <option value="Mike Ross">Mike Ross</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label>Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleInputChange}>
                                <option value="Female">Female</option>
                                <option value="Male">Male</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label>Services Type</label>
                            <select name="serviceType" value={formData.serviceType} onChange={handleInputChange}>
                                <option value="Hair Cut">Hair Cut</option>
                                <option value="Hair Spa">Hair Spa</option>
                                <option value="Hair Color">Hair Color</option>
                                <option value="Facial">Facial</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label>Service Category</label>
                            <select name="category" value={formData.category} onChange={handleInputChange}>
                                <option value="Normal">Normal</option>
                                <option value="Premium">Premium</option>
                                <option value="VIP">VIP</option>
                            </select>
                        </div>
                        <div className="col-md-6">
                            <label>Select Date</label>
                            <input type="date" name="date" value={formData.date} onChange={handleInputChange} required />
                        </div>
                        <div className="col-md-6">
                            <label>Time</label>
                            <input type="time" name="time" value={formData.time} onChange={handleInputChange} required />
                        </div>
                        <div className="col-12">
                            <label>Message</label>
                            <textarea name="message" placeholder="Enter your Message here..." value={formData.message} onChange={handleInputChange} />
                        </div>
                        <div className="col-md-12 price-box d-flex align-items-center justify-content-between">
                            <div className="text-start">
                                <span>Total</span>
                                <h4>₹{serviceFromState?.price || "1,499"} <del>₹{serviceFromState?.originalPrice || "2,499"}</del></h4>
                            </div>
                            <span className="discount text-white"><CirclePercent size={15} /> 40% OFF</span>
                        </div>
                        <div className="col-md-12 d-flex align-items-center justify-content-between">
                            <div className="terms">
                                <input type="checkbox" className="w-auto form-check-input" required />
                                <label>I agree with <a href="/"> Terms of Use </a> and <a href="/"> Privacy Policy </a></label>
                            </div>
                            <button type="submit" className="book-btn" disabled={isSubmitting}>
                                {isSubmitting ? "Booking..." : "Book Now"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section >
    );
};

export default BookingPage;
