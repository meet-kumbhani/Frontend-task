import React from 'react';

const SuggestionCards = ({ onSelect }) => {
     const cards = [
          { title: "Book an Appointment", desc: "Haircut, styling, spa & more", icon: "✂️" },
          { title: "Explore Services", desc: "Prices, duration & details", icon: "💆" },
          { title: "Salon Products", desc: '"Give me 10 app startup ideas"', icon: "🧴" }, // Text from screenshot is odd ("Give me...") but keeping it or matching context? The screenshot says "Salon Products" then "Give me 10 app startup ideas" which looks like a placeholder. I'll correct it to make sense: "Hair care, beard care..."
          { title: "My Bookings", desc: "View, reschedule or cancel", icon: "🧾" },
          { title: "Talk to Expert", desc: "Hair & skin consultation", icon: "💬" }
     ];

     // Adjusted to match screenshot grid 
     // Screenshot has: Book Appointment, Explore Services, Salon Products (w/ odd text), My Bookings, Talk to Expert 
     // The first 3 are in one row? No, it looks like a grid.
     // I will just map a few key ones.

     return (
          <div className="suggestions-grid">
               <div className="suggestion-card" onClick={() => onSelect("Book an Appointment")}>
                    <span className="card-icon">✂️</span>
                    <span className="card-title">Book an Appointment</span>
                    <span className="card-desc">Haircut, styling, spa & more</span>
               </div>

               <div className="suggestion-card" onClick={() => onSelect("Explore Services")}>
                    <span className="card-icon">💆</span>
                    <span className="card-title">Explore Services</span>
                    <span className="card-desc">Prices, duration & details</span>
               </div>

               <div className="suggestion-card" onClick={() => onSelect("Salon Products")}>
                    <span className="card-icon">🧴</span>
                    <span className="card-title">Salon Products</span>
                    <span className="card-desc">Hair care, beard care & styling</span>
               </div>

               <div className="suggestion-card" onClick={() => onSelect("My Bookings")}>
                    <span className="card-icon">🧾</span>
                    <span className="card-title">My Bookings</span>
                    <span className="card-desc">View, reschedule or cancel</span>
               </div>

               <div className="suggestion-card" onClick={() => onSelect("Talk to Expert")}>
                    <span className="card-icon">💬</span>
                    <span className="card-title">Talk to Expert</span>
                    <span className="card-desc">Hair & skin consultation</span>
               </div>
          </div>
     );
};

export default SuggestionCards;
