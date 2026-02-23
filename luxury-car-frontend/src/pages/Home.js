import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import '../styles/home.css';

const API = 'http://localhost:8080/api/cars';

export default function Home() {
    const [cars, setCars] = useState([]);
    const [filteredCars, setFilteredCars] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filters
    const [filters, setFilters] = useState({
        brand: '',
        type: '',
        minPrice: '',
        maxPrice: ''
    });

    const brands = ['BMW', 'Audi', 'Mercedes-Benz', 'Porsche', 'Ferrari', 'Lamborghini', 'Rolls-Royce', 'Bentley', 'McLaren', 'Aston Martin'];
    const types = ['SUV', 'Sedan', 'Coupe', 'Sports', 'Convertible'];

    useEffect(() => {
        fetchCars();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [cars, filters]);

    const fetchCars = async () => {
        try {
            const res = await axios.get(API);
            // Filter out sold cars from public view if desired, or keep them marked as sold
            // For now, let's show all but maybe sort by availability
            setCars(res.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch cars", err);
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let result = cars;

        if (filters.brand) {
            result = result.filter(c => c.brand === filters.brand);
        }
        if (filters.type) {
            result = result.filter(c => c.carType === filters.type);
        }
        if (filters.minPrice) {
            result = result.filter(c => c.price >= parseInt(filters.minPrice));
        }
        if (filters.maxPrice) {
            result = result.filter(c => c.price <= parseInt(filters.maxPrice));
        }

        setFilteredCars(result);
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const clearFilters = () => {
        setFilters({ brand: '', type: '', minPrice: '', maxPrice: '' });
    };

    const formatPrice = (p) => p ? `$${Number(p).toLocaleString()}` : 'Price on Request';

    return (
        <div className="home-page">
            <Navbar />

            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>Experience the Extraordinary</h1>
                    <p>Discover our exclusive collection of the world's finest luxury automobiles.</p>
                    <a href="#collection" className="hero-btn">View Collection</a>
                </div>
            </div>

            {/* Main Content */}
            <div id="collection" className="main-content">

                {/* Sidebar Filters */}
                <aside className="filters-sidebar">
                    <h3>Filter By</h3>

                    <div className="filter-group">
                        <label>Brand</label>
                        <select name="brand" value={filters.brand} onChange={handleFilterChange}>
                            <option value="">All Brands</option>
                            {brands.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>Body Type</label>
                        <select name="type" value={filters.type} onChange={handleFilterChange}>
                            <option value="">All Types</option>
                            {types.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>Price Range</label>
                        <div className="price-inputs">
                            <input
                                type="number"
                                name="minPrice"
                                placeholder="Min"
                                value={filters.minPrice}
                                onChange={handleFilterChange}
                            />
                            <input
                                type="number"
                                name="maxPrice"
                                placeholder="Max"
                                value={filters.maxPrice}
                                onChange={handleFilterChange}
                            />
                        </div>
                    </div>

                    <button className="clear-filters-btn" onClick={clearFilters}>
                        Clear Filters
                    </button>
                </aside>

                {/* Car Grid */}
                <div className="car-grid-container">
                    <div className="grid-header">
                        <h2>Our Collection</h2>
                        <span>{filteredCars.length} vehicles found</span>
                    </div>

                    {loading ? (
                        <div className="loading">Loading collection...</div>
                    ) : filteredCars.length === 0 ? (
                        <div className="no-results">No cars match your criteria.</div>
                    ) : (
                        <div className="car-grid">
                            {filteredCars.map(car => (
                                <Link to={`/car/${car.id}`} key={car.id} className="car-card">
                                    <div className="card-image-wrapper">
                                        <img
                                            src={car.images && car.images.length > 0 ? car.images[0].imageUrl : 'https://via.placeholder.com/400x300?text=No+Image'}
                                            alt={`${car.brand} ${car.model}`}
                                            className="card-image"
                                            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Image+Unavailable'; }}
                                        />
                                        <div className="card-overlay">
                                            <span>View Details</span>
                                        </div>
                                        {car.status !== 'Available' && (
                                            <div className={`status-badge ${car.status.toLowerCase()}`}>
                                                {car.status}
                                            </div>
                                        )}
                                    </div>
                                    <div className="card-details">
                                        <h3 className="card-title">{car.year} {car.brand} {car.model}</h3>
                                        <div className="card-specs">
                                            <span>{car.mileage ? `${car.mileage.toLocaleString()} mi` : 'New'}</span>
                                            <span>•</span>
                                            <span>{car.horsepower} HP</span>
                                        </div>
                                        <div className="card-price">{formatPrice(car.price)}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
