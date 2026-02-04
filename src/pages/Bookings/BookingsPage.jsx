import React, { useState, useEffect } from "react";
import { bookingService } from "../../services/api";

export default function BookingList() {
     const [activeTab, setActiveTab] = useState("All");
     const [bookings, setBookings] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState(null);

     const getTabCount = (label) => {
          if (label === "All") return bookings.length;
          return bookings.filter(b => b.status === label).length;
     };

     const tabs = [
          { label: "All", count: getTabCount("All") },
          { label: "Pending", count: getTabCount("Pending") },
          { label: "Canceled", count: getTabCount("Canceled") },
          { label: "Completed", count: getTabCount("Completed") },
     ];

     useEffect(() => {
          const fetchBookings = async () => {
               try {
                    setLoading(true);
                    const response = await bookingService.getAll();
                    setBookings(response.data);
                    setLoading(false);
               } catch (err) {
                    console.error("Error fetching bookings:", err);
                    setError("Failed to load bookings. Please try again later.");
                    setLoading(false);
               }
          };

          fetchBookings();
     }, []);

     const filteredBookings = activeTab === "All"
          ? bookings
          : bookings.filter(b => b.status === activeTab);

     if (loading) {
          return (
               <div className="container py-5 text-center">
                    <div className="spinner-border text-primary" role="status">
                         <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2">Loading your bookings...</p>
               </div>
          );
     }

     if (error) {
          return (
               <div className="container py-5 text-center">
                    <div className="alert alert-danger" role="alert">
                         {error}
                    </div>
               </div>
          );
     }

     return (
          <div className="container">
               <div className="row py-3">
                    <div className="col-3">
                         <div className="sidebar-wrapper">
                              {/* Profile Card */}
                              <div className="profile-card text-center">
                                   <img
                                        src="https://i.pravatar.cc/150?img=3"
                                        alt="profile"
                                        className="profile-img"
                                   />
                                   <h6 className="mt-3 mb-1">John Smith</h6>
                                   <p className="text-muted small">Member Since Sep 2021</p>
                              </div>

                              {/* Menu */}
                              <ul className="menu-list">
                                   <li>
                                        <span className="icon">🏠</span> Dashboard
                                   </li>
                                   <li className="active">
                                        <span className="icon">📱</span> Bookings
                                   </li>
                                   <li>
                                        <span className="icon">🤍</span> Favorites
                                   </li>
                                   <li>
                                        <span className="icon">👛</span> Wallet
                                   </li>
                                   <li>
                                        <span className="icon">⭐</span> Reviews
                                   </li>
                                   <li>
                                        <span className="icon">💬</span> Chat
                                   </li>
                                   <li className="settings">
                                        <span className="icon">⚙️</span> Settings
                                        <span className="arrow">›</span>
                                   </li>
                                   <li className="logout">
                                        <span className="icon">🚪</span> Logout
                                   </li>
                              </ul>
                         </div>
                    </div>
                    <div className="col-9">
                         <div className="page-bg d-flex justify-content-center">

                              <div className="booking-wrapper">

                                   {/* Tabs */}
                                   <div className="d-flex align-items-center border-bottom pb-3 mb-4">
                                        {tabs.map((tab) => (
                                             <button
                                                  key={tab.label}
                                                  className={`tab-btn me-4 ${activeTab === tab.label ? "active" : ""
                                                       }`}
                                                  onClick={() => setActiveTab(tab.label)}
                                             >
                                                  {tab.label} ({tab.count})
                                             </button>
                                        ))}

                                        <div className="ms-auto text-muted small">Sort by ↕</div>
                                   </div>

                                   {/* Booking Cards */}
                                   {filteredBookings.length > 0 ? (
                                        filteredBookings.map((item) => (
                                             <div key={item.id} className="booking-card mb-3 d-flex gap-3">

                                                  <div className="flex-grow-1">
                                                       <div className="d-flex justify-content-between align-items-center">
                                                            <div className="d-flex justify-content-between align-items-center gap-3">
                                                                 <input type="checkbox" className="form-check-input" />
                                                                 <div>
                                                                      <h6 className="service-title mb-1">{item.name}</h6>
                                                                      <small className="ref-id">Ref: {item.ref}</small>
                                                                 </div>
                                                            </div>

                                                            <span
                                                                 className={
                                                                      item.status === "Completed"
                                                                           ? "status-completed"
                                                                           : item.status === "Pending"
                                                                                ? "status-pending"
                                                                                : "status-canceled"
                                                                 }
                                                            >
                                                                 {item.status}
                                                            </span>
                                                       </div>
                                                       <hr className="text-muted" />
                                                       <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
                                                            <p className="booking-date mb-0">
                                                                 <span>Booking Date</span> {item.date}
                                                            </p>

                                                            <p className="total-paid mb-0">Total paid ₹{item.price}</p>

                                                            <a href="#" className="details-link">
                                                                 {item.duration}h Duration →
                                                            </a>
                                                       </div>
                                                  </div>
                                             </div>
                                        ))
                                   ) : (
                                        <div className="text-center py-5">
                                             <p className="text-muted">No bookings found for this tab.</p>
                                        </div>
                                   )}

                                   {/* Pagination */}
                                   <div className="d-flex justify-content-center gap-2 mt-4">
                                        <button className="pagination-btn">‹</button>
                                        <button className="pagination-btn active">1</button>
                                        <button className="pagination-btn">2</button>
                                        <button className="pagination-btn">3</button>
                                        <button className="pagination-btn">›</button>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
}
