import { Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";
import BookingPage from "../pages/Booking/BookingPage";
import BookingList from "../pages/Bookings/BookingsPage";
import ChatLayout from "../components/Chat/ChatLayout";

const AppRouter = () => {
    return (
        <>
            <Routes>
                <Route
                    path="/"
                    element={
                        <Dashboard />
                    }
                />
                <Route
                    path="/book"
                    element={
                        <BookingPage />
                    }
                />

                <Route
                    path="/bookings"
                    element={
                        <BookingList />
                    }
                />
                <Route
                    path="/chat"
                    element={
                        <ChatLayout />
                    }
                />
            </Routes>
        </>
    );
};

export default AppRouter;
