import React from 'react';
import { PenSquare, PanelLeft } from 'lucide-react';
import { images } from '../../assets/js/images';

const Sidebar = ({ onNewChat }) => {
     return (
          <div className="chat-sidebar">
               <div className="sidebar-header">
                    <div className="navbar-brand d-flex align-items-center">
                         <img
                              src={images.logo}
                              alt="Company Logo"
                              className="img-fluid"
                              style={{ height: "40px" }}
                         />
                    </div>
                    <PanelLeft size={20} color="#666" style={{ cursor: 'pointer' }} />
               </div>

               <button className="new-chat-btn" onClick={onNewChat}>
                    <PenSquare size={18} />
                    New Chat
               </button>

               <div className="history-section">
                    <div className="history-group">
                         <div className="history-label">Today</div>

                         <div className="history-item highlight" style={{ marginBottom: '15px' }}>
                              <strong>Book an Appointment</strong>
                              <span className="history-item-subtitle" style={{ display: 'block', marginTop: '5px', fontSize: '0.8rem' }}>Haircut, styling, spa & grooming services</span>
                         </div>

                         <div className="history-item">
                              <strong>Wellness Coach</strong>
                              <span className="history-item-subtitle">Hair & scalp care tips for today</span>
                         </div>

                         <div className="history-item">
                              <strong>Explore Services</strong>
                              <span className="history-item-subtitle">Prices, duration & service details</span>
                         </div>

                         <div className="history-item">
                              <strong>Salon Products</strong>
                              <span className="history-item-subtitle">Hair care, beard care & styling...</span>
                         </div>

                         <div className="history-item">
                              <strong>Offers & Memberships</strong>
                              <span className="history-item-subtitle">Current deals, packages & loy...</span>
                         </div>
                    </div>

                    <div className="history-group">
                         <div className="history-label">Yesterday</div>
                         <div className="history-item">
                              <strong>My Appointments</strong>
                              <span className="history-item-subtitle">View, reschedule or cancel book...</span>
                         </div>
                         <div className="history-item">
                              <strong>Order Tracker</strong>
                              <span className="history-item-subtitle">Your product order is on the way...</span>
                         </div>
                         <div className="history-item">
                              <strong>Hair Consultation</strong>
                              <span className="history-item-subtitle">Personalized style & care advice</span>
                         </div>
                    </div>
               </div>

               {/* Botom user profile area could go here if needed */}
          </div>
     );
};

export default Sidebar;
