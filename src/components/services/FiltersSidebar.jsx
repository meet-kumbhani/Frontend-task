import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";
import { faStar as faStarSolid } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FunnelPlus, Search } from "lucide-react";

const FiltersSidebar = () => {
    return (
        <div className="card border-0 p-3">
            <div className="d-flex justify-content-between align-items-center">
                <h5 className="fw-semibold mb-0"><FunnelPlus size={17} /> Filters</h5>
                <p className="mb-0 fs-13+ text-hover">Reset Filter</p>
            </div>
            <hr className="text-muted" />
            <h5 className="form-label mb-3 sidebar-title">Search By Keyword</h5>
            <div className="">
                <input
                    type="text"
                    className="form-control"
                    placeholder="What are you looking for?"
                />
            </div>

            <hr className="text-muted" />

            <h5 className="fw-semibold sidebar-title">Categories</h5>
            {[
                "All Categories",
                "Hair Cut and Blow Dry",
                "Royal Hair Cut",
                "Kids Cut",
                "Elegant Hair Wash",
                "Hair Color"
            ].map((item, i) => (
                <div className="form-check d-flex gap-2 align-items-center" key={i}>
                    <input className="form-check-input mt-0" type="checkbox" />
                    <label className="form-check-label">{item}</label>
                </div>
            ))}

            <hr className="text-muted" />

            <div className="">
                <h5 className="fw-semibold sidebar-title">Sub Category</h5>
                <select className="form-select w-100">
                    <option>Price Low to High</option>
                    <option>Price High to Low</option>
                    <option>Rating</option>
                </select>
            </div>
            <hr />
            <div className="">
                <h5 className="fw-semibold sidebar-title">Location</h5>
                <select className="form-select w-100">
                    <option>Price Low to High</option>
                    <option>Price High to Low</option>
                    <option>Rating</option>
                </select>
            </div>
            <hr />
            <h6>Price Range</h6>
            <input type="range" className="form-range" />

            <h6 className="mt-3">Ratings</h6>

            {[5, 4, 3, 2, 1].map((r) => (
                <>
                    <div className="d-flex justify-content-between align-items-center">
                        <div className="form-check d-flex gap-1 align-items-center" key={r}>
                            <input className="form-check-input mt-0" type="checkbox" />
                            <label className="form-check-label d-flex align-items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <FontAwesomeIcon
                                        key={i}
                                        icon={i < r ? faStarSolid : faStarRegular}
                                        className={i < r ? "text-warning" : "text-muted"}
                                    />
                                ))}
                            </label>
                        </div>
                        <span className="fs-14 text-muted">(55)</span>
                    </div>
                </>
            ))}


            <button className="btn btn-dark w-100 py-2 mt-4">
                <Search size={15} className="me-2" />Search
            </button>
        </div>
    );
};

export default FiltersSidebar;
