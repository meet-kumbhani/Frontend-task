import { ArrowBigLeft, ArrowLeft, ArrowRight } from 'lucide-react';
import React from 'react';

const Pagination = ({
    currentPage = 1,
    totalPages = 4,
    onPageChange
}) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    const handlePrevClick = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNextClick = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const handlePageClick = (page) => {
        onPageChange(page);
    };

    return (
        <div className="pagination-container">
            <button
                className={`pagination-button prev-button ${currentPage === 1 ? 'disabled' : ''}`}
                onClick={handlePrevClick}
                disabled={currentPage === 1}
            >
                <span className="button-text"><ArrowLeft size={20} /> Prev</span>
            </button>

            <div className="page-numbers">
                {pages.map((page) => (
                    <button
                        key={page}
                        className={`page-number ${currentPage === page ? 'active' : ''}`}
                        onClick={() => handlePageClick(page)}
                    >
                        {page}
                    </button>
                ))}
            </div>

            <button
                className={`pagination-button next-button ${currentPage === totalPages ? 'disabled' : ''}`}
                onClick={handleNextClick}
                disabled={currentPage === totalPages}
            >
                <span className="button-text">Next <ArrowRight size={20} />
                </span>
            </button>
        </div>
    );
};

export default Pagination;