import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Heart, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ServiceCard = ({ service }) => {
    const navigate = useNavigate();

    if (!service) return null;

    const handleBookNow = () => {
        navigate("/book", { state: { service } });
    };

    return (
        <div className="card service-card h-100">
            <div className="card-img-top position-relative">
                <img
                    src={service.image || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"}
                    className="w-100"
                    alt={service.name}
                    style={{ height: "200px", objectFit: "cover" }}
                />
                <span className="badge bg-light p-2 text-dark position-absolute top-0 start-0 m-3">
                    {service.category}
                </span>

            </div>
            <div className="fav-icon">
                <Heart size={17} />
            </div>

            <div className="card-body">
                <h6 className="fw-bold mb-1">{service.name}</h6>
                <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted d-flex align-items-center gap-1">
                        <MapPin size={16} /> {service.location}
                    </small>
                    <div>
                        <span className="text-warning">
                            <FontAwesomeIcon icon={faStar} />
                        </span>
                        <span> {service.rating}</span>
                    </div>
                </div>

                <div className="d-flex align-items-center justify-content-between mt-3">
                    <div className="d-flex align-items-center gap-2">
                        <p className="mb-0 fw-bold">₹{service.price}</p>
                        {service.originalPrice && (
                            <p className="mb-0 fs-15 text-muted text-decoration-line-through">₹{service.originalPrice}</p>
                        )}
                    </div>

                    <button className="btn btn-secondary" onClick={handleBookNow}>
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
