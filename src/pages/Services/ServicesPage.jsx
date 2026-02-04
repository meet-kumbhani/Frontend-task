import React, { useState, useEffect } from "react";
import { bookingService } from "../../services/api";
import FiltersSidebar from "../../components/services/FiltersSidebar";
import ServiceCard from "../../components/services/ServiceCard";
import Pagination from "../../components/common/Pagination";

const ServicesPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoading(true);
                const response = await bookingService.getServices();
                setServices(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching services:", err);
                setError("Failed to load services.");
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    const itemsPerPage = 12;
    const totalPages = Math.ceil(services.length / itemsPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentServices = services.slice(indexOfFirstItem, indexOfLastItem);

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5 text-center">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <div className="row">
                <div className="col-xl-3">
                    <FiltersSidebar />
                </div>

                <div className="col-xl-9">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="mb-0 fw-semibold">
                            Found <span className="text-primary">{services.length}</span> Services
                        </h4>

                        <div className="d-flex align-items-center gap-2">
                            <p className="mb-0 text-muted">Sort</p>
                            <select className="form-select w-auto">
                                <option>Price Low to High</option>
                                <option>Price High to Low</option>
                                <option>Rating</option>
                            </select>
                        </div>
                    </div>

                    <div className="row g-4 mb-5">
                        {currentServices.map((service) => (
                            <div className="col-xl-4 col-lg-6" key={service.id}>
                                <ServiceCard service={service} />
                            </div>
                        ))}
                    </div>

                    <div className="d-flex justify-content-center">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;
