import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/properties/PropertyCard';

// Import images (reusing slider images for demo)
import rentImg from '../resources/home-slider/rent.png';
import buyImg from '../resources/home-slider/buy.png';
import sellImg from '../resources/home-slider/sell.png';

const PROPERTIES_DATA = [
    {
        id: 1,
        title: 'Sowparnika Ashiyana',
        location: 'Whitefield, Bangalore',
        price: '₹50.96 L - ₹97.06 L',
        priceVal: 5000000,
        type: 'Apartment',
        bhk: '2, 3 BHK Flats',
        area: '1050 sq.ft',
        status: 'Ready',
        builder: 'Sowparnika Group',
        builderLogo: 'https://via.placeholder.com/30?text=SG',
        image: rentImg,
    },
    {
        id: 2,
        title: 'Prestige Primrose Hills',
        location: 'Kanakapura Road, Bangalore',
        price: '₹53.76 L - ₹1.26 Crs',
        priceVal: 6000000,
        type: 'Apartment',
        bhk: '1, 2, 3 BHK Flats',
        area: '584 sq.ft onwards',
        status: 'Under Construction',
        builder: 'Prestige Group',
        builderLogo: 'https://via.placeholder.com/30?text=PG',
        image: buyImg,
    },
    {
        id: 3,
        title: 'Bren Northern Lights',
        location: 'Jakkur, Bangalore',
        price: '₹58 L - ₹97 L',
        priceVal: 5800000,
        type: 'Apartment',
        bhk: '1, 2 Flats',
        area: '700 sq.ft',
        status: 'Ready',
        builder: 'Bren Corporation',
        builderLogo: 'https://via.placeholder.com/30?text=BC',
        image: sellImg,
    },
    {
        id: 4,
        title: 'Godrej Air',
        location: 'Whitefield, Bangalore',
        price: '₹1.1 Cr - ₹1.8 Cr',
        priceVal: 11000000,
        type: 'Villa',
        bhk: '3, 4 BHK',
        area: '1800 sq.ft',
        status: 'Ready',
        builder: 'Godrej Properties',
        builderLogo: 'https://via.placeholder.com/30?text=GP',
        image: rentImg,
    },
    {
        id: 5,
        title: 'Brigade Utopia',
        location: 'Varthur, Bangalore',
        price: '₹80 L - ₹1.5 Cr',
        priceVal: 8000000,
        type: 'Apartment',
        bhk: '2, 3 BHK',
        area: '1200 sq.ft',
        status: 'Under Construction',
        builder: 'Brigade Group',
        builderLogo: 'https://via.placeholder.com/30?text=BG',
        image: buyImg,
    },
];

const PropertiesPage = () => {
    const [searchParams] = useSearchParams();
    const [filterType, setFilterType] = useState('All');
    const [filterLocation, setFilterLocation] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [items, setItems] = useState(PROPERTIES_DATA);

    const applyFilters = (type, location, query) => {
        let filtered = PROPERTIES_DATA;

        // Type Filter
        if (type !== 'All') {
            if (type === 'Flat') {
                filtered = filtered.filter(item => item.type === '2BHK' || item.type === '3BHK');
            } else if (type === 'Commercial') {
                filtered = filtered.filter(item => item.type === 'Properties');
            } else {
                filtered = filtered.filter(item => item.type === type);
            }
        }

        // Location Filter
        if (location !== 'All') {
            if (location === 'City') {
                filtered = filtered.filter(item => item.location.includes('City'));
            } else {
                filtered = filtered.filter(item => item.location.includes(location));
            }
        }

        // Search Query Filter
        if (query) {
            const lowerQuery = query.toLowerCase();
            filtered = filtered.filter(item =>
                item.title.toLowerCase().includes(lowerQuery) ||
                item.location.toLowerCase().includes(lowerQuery)
            );
        }

        setItems(filtered);
    };

    useEffect(() => {
        const typeParam = searchParams.get('type');
        const queryParam = searchParams.get('query');

        if (typeParam || queryParam) {
            const initialType = typeParam || 'All';
            const initialQuery = queryParam || '';

            setFilterType(initialType);
            setSearchQuery(initialQuery);
            applyFilters(initialType, filterLocation, initialQuery);
        }
    }, [searchParams]);

    const onTypeChange = (e) => {
        const type = e.target.value;
        setFilterType(type);
        applyFilters(type, filterLocation, searchQuery);
    }

    const onLocationChange = (e) => {
        const location = e.target.value;
        setFilterLocation(location);
        applyFilters(filterType, location, searchQuery);
    }

    const onSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        applyFilters(filterType, filterLocation, query);
    }

    return (
        <div className="properties-page-container">
            {/* Header Search Section */}
            <div className="properties-search-header py-3 shadow-sm sticky-top bg-white border-bottom">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10 col-lg-8">
                            <div className="input-group search-bar-group shadow-sm rounded-pill overflow-hidden border">
                                <select
                                    className="form-select border-0 bg-light"
                                    style={{ maxWidth: '150px' }}
                                    value={filterLocation}
                                    onChange={onLocationChange}
                                >
                                    <option value="All">All Cities</option>
                                    <option value="Bangalore">Bangalore</option>
                                    <option value="Mumbai">Mumbai</option>
                                    <option value="Delhi">Delhi</option>
                                </select>
                                <input
                                    type="text"
                                    className="form-control border-0 py-2"
                                    placeholder="Search for locality, landmark, project, or builder..."
                                    value={searchQuery}
                                    onChange={onSearchChange}
                                />
                                <button className="btn btn-primary px-4" type="button">
                                    <i className="fas fa-search me-2"></i> Search
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container py-4">
                <div className="row g-4">
                    {/* Sidebar Filters */}
                    <div className="col-lg-3 d-none d-lg-block">
                        <div className="filter-sidebar card shadow-sm border-0 sticky-top" style={{ top: '100px', zIndex: 1 }}>
                            <div className="card-header bg-white border-bottom-0 pt-3 pb-2">
                                <div className="d-flex justify-content-between align-items-center">
                                    <h5 className="fw-bold mb-0 text-secondary">Filter your Search</h5>
                                    <button
                                        className="btn btn-link text-secondary text-decoration-none p-0 small"
                                        onClick={() => {
                                            setFilterType('All');
                                            setFilterLocation('All');
                                            setSearchQuery('');
                                        }}
                                    >
                                        <i className="fas fa-redo-alt me-1"></i> Reset
                                    </button>
                                </div>
                            </div>
                            <div className="card-body scrollable-filters" style={{ maxHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>

                                {/* Property Type */}
                                <div className="mb-4">
                                    <label className="fw-bold text-secondary mb-2 small text-uppercase">Property Type</label>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" id="typeApartment"
                                            checked={filterType === 'Apartment'}
                                            onChange={() => setFilterType(filterType === 'Apartment' ? 'All' : 'Apartment')}
                                        />
                                        <label className="form-check-label text-muted" htmlFor="typeApartment">Apartment</label>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" id="typeVilla"
                                            checked={filterType === 'Villa'}
                                            onChange={() => setFilterType(filterType === 'Villa' ? 'All' : 'Villa')}
                                        />
                                        <label className="form-check-label text-muted" htmlFor="typeVilla">Gated Community Villa</label>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" id="typeFloor" />
                                        <label className="form-check-label text-muted" htmlFor="typeFloor">Independent Floor</label>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="checkbox" id="typeHouse" />
                                        <label className="form-check-label text-muted" htmlFor="typeHouse">Independent House</label>
                                    </div>
                                </div>

                                {/* Apartment Type */}
                                <div className="mb-4">
                                    <label className="fw-bold text-secondary mb-2 small text-uppercase">Apartment Type</label>
                                    <div className="d-flex flex-wrap gap-2">
                                        {['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK'].map(type => (
                                            <button
                                                key={type}
                                                className={`btn btn-sm ${filterType === type ? 'btn-primary' : 'btn-outline-light text-dark border'}`}
                                                onClick={() => setFilterType(filterType === type ? 'All' : type)}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div className="mb-4">
                                    <label className="fw-bold text-secondary mb-2 small text-uppercase">Price Range: ₹0 to ₹50 Cr</label>
                                    <input type="range" className="form-range" min="0" max="100" id="customRange2" />
                                    <div className="d-flex justify-content-between mt-2">
                                        <div className="bg-light px-2 py-1 rounded small border">₹ 0</div>
                                        <div className="bg-light px-2 py-1 rounded small border">₹ 10 Cr+</div>
                                    </div>
                                </div>

                                {/* Property Status */}
                                <div className="mb-4">
                                    <label className="fw-bold text-secondary mb-2 small text-uppercase">Property Status</label>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="radio" name="status" id="statusUnderConst" />
                                        <label className="form-check-label text-muted" htmlFor="statusUnderConst">Under Construction</label>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="radio" name="status" id="statusReady" defaultChecked />
                                        <label className="form-check-label text-muted" htmlFor="statusReady">Ready</label>
                                    </div>
                                </div>

                                <button className="btn btn-primary w-100 fw-bold">Apply Filters</button>

                            </div>
                        </div>
                    </div>

                    {/* Properties List */}
                    <div className="col-lg-9">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="text-secondary fw-normal">Showing <span className="fw-bold text-dark">{items.length}</span> Properties in <span className="fw-bold text-dark">{filterLocation === 'All' ? 'Bangalore' : filterLocation}</span></h5>
                            <div className="d-flex gap-2">
                                <button className="btn btn-outline-secondary btn-sm"><i className="fas fa-list"></i> List</button>
                                <button className="btn btn-outline-secondary btn-sm"><i className="fas fa-map-marker-alt"></i> Map</button>
                            </div>
                        </div>

                        <div className="properties-list d-flex flex-column gap-4">
                            {items.length > 0 ? (
                                items.map((property) => (
                                    <PropertyCard key={property.id} property={property} />
                                ))
                            ) : (
                                <div className="text-center py-5">
                                    <div className="mb-3">
                                        <i className="fas fa-home fa-4x text-muted opacity-25"></i>
                                    </div>
                                    <h4 className="text-muted">No properties found matching your criteria.</h4>
                                    <button
                                        className="btn btn-outline-primary mt-3"
                                        onClick={() => {
                                            setFilterType('All');
                                            setFilterLocation('All');
                                            setSearchQuery('');
                                        }}
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertiesPage;
