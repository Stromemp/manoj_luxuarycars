import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import '../styles/cardetails.css';

const API = 'http://localhost:8080/api/cars';
const INQUIRY_API = 'http://localhost:8080/api/inquiries';

const inquiryTypes = ['General', 'Test Drive', 'Price Quote', 'Trade-In', 'Financing'];

export default function CarDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState(null);
    const [activeImage, setActiveImage] = useState('');
    const [activeSection, setActiveSection] = useState('overview');
    const [showModal, setShowModal] = useState(false);
    const [inquiry, setInquiry] = useState({ name: '', email: '', phone: '', message: '', inquiryType: 'General' });
    const [sending, setSending] = useState(false);
    const [msg, setMsg] = useState('');

    useEffect(() => { fetchCarDetails(); }, [id]);

    // Auto-fill inquiry form for logged-in users
    useEffect(() => {
        const token = localStorage.getItem('token');
        const userId = localStorage.getItem('userId');
        const fullName = localStorage.getItem('fullName') || '';
        const email = localStorage.getItem('email') || '';

        if (token && userId) {
            // Immediately fill name & email from localStorage
            setInquiry(prev => ({ ...prev, name: fullName, email: email }));

            // Fetch profile to get phone number
            axios.get(`http://localhost:8080/api/auth/profile/${userId}`)
                .then(res => {
                    setInquiry(prev => ({
                        ...prev,
                        name: res.data.fullName || prev.name,
                        email: res.data.email || prev.email,
                        phone: res.data.phone || ''
                    }));
                })
                .catch(() => {}); // silently ignore if profile fetch fails
        }
    }, []);

    const fetchCarDetails = async () => {
        try {
            const res = await axios.get(`${API}/${id}`);
            setCar(res.data);
            if (res.data.images?.length > 0) setActiveImage(res.data.images[0].imageUrl);
        } catch { navigate('/'); }
    };

    const handleInquirySubmit = async (e) => {
        e.preventDefault(); setSending(true);
        try {
            await axios.post(INQUIRY_API, { ...inquiry, carId: car.id, carDetails: `${car.year} ${car.brand} ${car.model}` });
            setMsg('Inquiry sent successfully! We will contact you soon.');
            // Reset message but keep user fields pre-filled for logged-in users
            const fullName = localStorage.getItem('fullName') || '';
            const email = localStorage.getItem('email') || '';
            setInquiry(prev => ({ name: fullName, email: email, phone: prev.phone, message: '', inquiryType: 'General' }));
            setTimeout(() => { setShowModal(false); setMsg(''); }, 3000);
        } catch { setMsg('Failed to send inquiry. Please try again.'); }
        finally { setSending(false); }
    };

    const splitFeatures = (str) => str ? str.split(',').map(s => s.trim()).filter(Boolean) : [];
    const formatPrice = (p) => p ? `$${Number(p).toLocaleString()}` : 'Price on Request';

    if (!car) return (
        <div style={{ minHeight: '100vh', background: '#0a0a0a', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ color: '#d4af37', fontSize: '18px', letterSpacing: '2px' }}>Loading...</div>
        </div>
    );

    const highlights = splitFeatures(car.highlights);
    const features = splitFeatures(car.features);
    const safetyFeatures = splitFeatures(car.safetyFeatures);
    const entertainmentFeatures = splitFeatures(car.entertainmentFeatures);
    const performanceFeatures = splitFeatures(car.performanceFeatures);

    const sections = [
        { id: 'overview', label: 'Overview', icon: '📋' },
        { id: 'performance', label: 'Performance', icon: '⚡' },
        { id: 'features', label: 'Features & Options', icon: '✨' },
        { id: 'safety', label: 'Safety', icon: '🛡️' },
        { id: 'history', label: 'Ownership', icon: '📜' },
    ];

    return (
        <div style={st.page}>
            <Navbar />

            {/* Hero: Gallery + Quick Info */}
            <div style={st.hero}>
                <div style={st.gallerySection}>
                    <div style={st.mainImageWrap}>
                        <img src={activeImage || 'https://via.placeholder.com/900x550'} alt={`${car.brand} ${car.model}`} style={st.mainImage}
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/900x550?text=No+Image'; }} />
                        <div style={st.imageOverlay}>
                            {car.condition && <span style={st.conditionBadge}>{car.condition}</span>}
                            <span style={{ ...st.statusBadge, background: car.status === 'Available' ? 'rgba(46,204,113,0.9)' : car.status === 'Sold' ? 'rgba(231,76,60,0.9)' : 'rgba(241,196,15,0.9)' }}>{car.status}</span>
                        </div>
                    </div>
                    {car.images?.length > 1 && (
                        <div style={st.thumbStrip}>
                            {car.images.map((img, idx) => (
                                <img key={idx} src={img.imageUrl} alt="" style={{ ...st.thumb, border: activeImage === img.imageUrl ? '2px solid #d4af37' : '2px solid transparent' }}
                                    onClick={() => setActiveImage(img.imageUrl)} onError={e => { e.target.style.display = 'none'; }} />
                            ))}
                        </div>
                    )}
                </div>

                <div style={st.quickInfo}>
                    <div style={st.breadcrumb}>
                        <span style={{ cursor: 'pointer', color: '#888' }} onClick={() => navigate('/')}>Home</span>
                        <span style={{ color: '#555' }}> / </span>
                        <span style={{ color: '#d4af37' }}>{car.brand} {car.model}</span>
                    </div>
                    <h1 style={st.carTitle}>{car.year} {car.brand} {car.model}</h1>
                    <div style={st.price}>{formatPrice(car.price)}</div>

                    {highlights.length > 0 && (
                        <div style={st.highlightsRow}>
                            {highlights.map((h, i) => <span key={i} style={st.highlightChip}>✓ {h}</span>)}
                        </div>
                    )}

                    <div style={st.quickSpecsGrid}>
                        {[
                            { icon: '🏁', label: 'Mileage', value: car.mileage ? `${Number(car.mileage).toLocaleString()} mi` : 'New' },
                            { icon: '⚙️', label: 'Engine', value: car.engine || car.fuelType || '—' },
                            { icon: '🔧', label: 'Transmission', value: car.transmission || '—' },
                            { icon: '🐎', label: 'Horsepower', value: car.horsepower ? `${car.horsepower} HP` : '—' },
                            { icon: '🎨', label: 'Exterior', value: car.color || '—' },
                            { icon: '🪑', label: 'Interior', value: car.interiorColor || '—' },
                        ].map((spec, i) => (
                            <div key={i} style={st.quickSpecItem}>
                                <span style={{ fontSize: '16px' }}>{spec.icon}</span>
                                <div><div style={{ fontSize: '10px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{spec.label}</div>
                                <div style={{ fontSize: '13px', color: '#fff', fontWeight: 500 }}>{spec.value}</div></div>
                            </div>
                        ))}
                    </div>

                    {(car.vin || car.stockNumber) && (
                        <div style={{ display: 'flex', gap: '20px', fontSize: '11px', color: '#666', marginTop: '12px' }}>
                            {car.vin && <span>VIN: <span style={{ color: '#999' }}>{car.vin}</span></span>}
                            {car.stockNumber && <span>Stock #: <span style={{ color: '#999' }}>{car.stockNumber}</span></span>}
                        </div>
                    )}

                    <div style={st.ctaRow}>
                        <button style={st.primaryBtn} onClick={() => setShowModal(true)}>Request Information</button>
                        <button style={st.secondaryBtn} onClick={() => { setInquiry({ ...inquiry, inquiryType: 'Test Drive' }); setShowModal(true); }}>Schedule Test Drive</button>
                    </div>
                </div>
            </div>

            {/* Section Navigation */}
            <div style={st.sectionNav}>
                {sections.map(sec => (
                    <button key={sec.id} onClick={() => setActiveSection(sec.id)}
                        style={{ ...st.sectionTab, ...(activeSection === sec.id ? st.sectionTabActive : {}) }}>
                        <span>{sec.icon}</span> {sec.label}
                    </button>
                ))}
            </div>

            {/* Content Sections */}
            <div style={st.contentArea}>

                {/* OVERVIEW */}
                {activeSection === 'overview' && (
                    <div>
                        <h2 style={st.sectionTitle}>Vehicle Overview</h2>
                        {car.description && <p style={st.descText}>{car.description}</p>}

                        <div style={st.detailGrid}>
                            <DetailCard title="Basic Information" items={[
                                { label: 'Brand', value: car.brand }, { label: 'Model', value: car.model },
                                { label: 'Year', value: car.year }, { label: 'Body Style', value: car.carType },
                                { label: 'Condition', value: car.condition }, { label: 'Status', value: car.status },
                                { label: 'Doors', value: car.numberOfDoors }, { label: 'Seats', value: car.numberOfSeats },
                            ]} />
                            <DetailCard title="Exterior & Interior" items={[
                                { label: 'Exterior Color', value: car.color }, { label: 'Interior Color', value: car.interiorColor },
                                { label: 'Body Style', value: car.carType },
                            ]} />
                        </div>
                    </div>
                )}

                {/* PERFORMANCE */}
                {activeSection === 'performance' && (
                    <div>
                        <h2 style={st.sectionTitle}>Performance & Specifications</h2>

                        {/* Performance Hero Stats */}
                        <div style={st.perfHero}>
                            {[
                                { label: 'Horsepower', value: car.horsepower ? `${car.horsepower}` : '—', unit: 'HP' },
                                { label: 'Torque', value: car.torque ? `${car.torque}` : '—', unit: 'lb-ft' },
                                { label: 'Top Speed', value: car.topSpeed ? `${car.topSpeed}` : '—', unit: 'mph' },
                                { label: '0-60 mph', value: car.acceleration || '—', unit: '' },
                            ].map((p, i) => (
                                <div key={i} style={st.perfStatCard}>
                                    <div style={{ fontSize: '32px', fontWeight: 700, color: '#d4af37' }}>{p.value}</div>
                                    <div style={{ fontSize: '12px', color: '#888' }}>{p.unit}</div>
                                    <div style={{ fontSize: '10px', color: '#666', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>{p.label}</div>
                                </div>
                            ))}
                        </div>

                        <div style={st.detailGrid}>
                            <DetailCard title="Powertrain" items={[
                                { label: 'Engine', value: car.engine }, { label: 'Horsepower', value: car.horsepower ? `${car.horsepower} HP` : null },
                                { label: 'Torque', value: car.torque ? `${car.torque} lb-ft` : null }, { label: 'Transmission', value: car.transmission },
                                { label: 'Drivetrain', value: car.drivetrain }, { label: 'Fuel Type', value: car.fuelType },
                            ]} />
                            <DetailCard title="Dynamics" items={[
                                { label: 'Top Speed', value: car.topSpeed ? `${car.topSpeed} mph` : null }, { label: '0-60 mph', value: car.acceleration },
                                { label: 'Mileage', value: car.mileage ? `${Number(car.mileage).toLocaleString()} mi` : null },
                            ]} />
                        </div>

                        {performanceFeatures.length > 0 && (
                            <div style={{ marginTop: '24px' }}>
                                <h3 style={st.subTitle}>Performance Features</h3>
                                <div style={st.featureChipGrid}>{performanceFeatures.map((f, i) => <span key={i} style={st.featureChip}>🏎️ {f}</span>)}</div>
                            </div>
                        )}
                    </div>
                )}

                {/* FEATURES */}
                {activeSection === 'features' && (
                    <div>
                        <h2 style={st.sectionTitle}>Features & Options</h2>

                        {features.length > 0 && (
                            <div style={{ marginBottom: '28px' }}>
                                <h3 style={st.subTitle}>Comfort & Convenience</h3>
                                <div style={st.featureChipGrid}>{features.map((f, i) => <span key={i} style={st.featureChip}>✓ {f}</span>)}</div>
                            </div>
                        )}
                        {entertainmentFeatures.length > 0 && (
                            <div style={{ marginBottom: '28px' }}>
                                <h3 style={st.subTitle}>Entertainment & Technology</h3>
                                <div style={st.featureChipGrid}>{entertainmentFeatures.map((f, i) => <span key={i} style={st.featureChip}>🎵 {f}</span>)}</div>
                            </div>
                        )}
                        {performanceFeatures.length > 0 && (
                            <div style={{ marginBottom: '28px' }}>
                                <h3 style={st.subTitle}>Performance Upgrades</h3>
                                <div style={st.featureChipGrid}>{performanceFeatures.map((f, i) => <span key={i} style={st.featureChip}>🏁 {f}</span>)}</div>
                            </div>
                        )}
                        {features.length === 0 && entertainmentFeatures.length === 0 && performanceFeatures.length === 0 && (
                            <p style={{ color: '#777', textAlign: 'center', padding: '40px' }}>No features listed for this vehicle.</p>
                        )}
                    </div>
                )}

                {/* SAFETY */}
                {activeSection === 'safety' && (
                    <div>
                        <h2 style={st.sectionTitle}>Safety & Security</h2>
                        {safetyFeatures.length > 0 ? (
                            <div style={st.safetyGrid}>
                                {safetyFeatures.map((f, i) => (
                                    <div key={i} style={st.safetyCard}>
                                        <div style={{ fontSize: '24px', marginBottom: '8px' }}>🛡️</div>
                                        <div style={{ fontSize: '13px', fontWeight: 500 }}>{f}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p style={{ color: '#777', textAlign: 'center', padding: '40px' }}>No safety features listed.</p>
                        )}
                    </div>
                )}

                {/* OWNERSHIP / HISTORY */}
                {activeSection === 'history' && (
                    <div>
                        <h2 style={st.sectionTitle}>Ownership & History</h2>
                        <div style={st.detailGrid}>
                            <DetailCard title="Vehicle History" items={[
                                { label: 'Previous Owners', value: car.previousOwners != null ? car.previousOwners : null },
                                { label: 'Service History', value: car.serviceHistory },
                                { label: 'Accident Free', value: car.accidentFree != null ? (car.accidentFree ? '✅ Yes' : '❌ No') : null },
                            ]} />
                            <DetailCard title="Protection" items={[
                                { label: 'Warranty', value: car.warranty },
                                { label: 'Condition', value: car.condition },
                            ]} />
                        </div>
                        {car.accidentFree && (
                            <div style={{ marginTop: '24px', padding: '20px', background: 'rgba(46,204,113,0.08)', border: '1px solid rgba(46,204,113,0.2)', borderRadius: '12px', textAlign: 'center' }}>
                                <div style={{ fontSize: '28px', marginBottom: '8px' }}>✅</div>
                                <div style={{ color: '#2ecc71', fontWeight: 600, fontSize: '15px' }}>Clean Vehicle History</div>
                                <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>This vehicle has no reported accidents</div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Floating CTA */}
            <div style={st.floatingCta}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div><div style={{ fontSize: '14px', fontWeight: 600 }}>{car.year} {car.brand} {car.model}</div><div style={{ fontSize: '18px', color: '#d4af37', fontWeight: 700 }}>{formatPrice(car.price)}</div></div>
                </div>
                <button style={st.primaryBtn} onClick={() => setShowModal(true)}>Get in Touch</button>
            </div>

            {/* Inquiry Modal */}
            {showModal && (
                <div style={st.modalBackdrop} onClick={() => setShowModal(false)}>
                    <div style={st.modal} onClick={e => e.stopPropagation()}>
                        <button style={st.closeBtn} onClick={() => setShowModal(false)}>✕</button>
                        <h2 style={{ color: '#d4af37', margin: '0 0 4px', fontSize: '20px' }}>Get in Touch</h2>
                        <p style={{ color: '#888', fontSize: '13px', marginBottom: '20px' }}>Interested in the {car.year} {car.brand} {car.model}?</p>

                        <div style={{ display: 'flex', gap: '6px', marginBottom: '18px', flexWrap: 'wrap' }}>
                            {inquiryTypes.map(t => (
                                <button key={t} type="button" onClick={() => setInquiry({ ...inquiry, inquiryType: t })}
                                    style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid ' + (inquiry.inquiryType === t ? '#d4af37' : '#333'), background: inquiry.inquiryType === t ? 'rgba(212,175,55,0.15)' : 'transparent', color: inquiry.inquiryType === t ? '#d4af37' : '#888', cursor: 'pointer', fontSize: '12px' }}>
                                    {t}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleInquirySubmit}>
                            <input style={st.modalInput} placeholder="Your Name" value={inquiry.name} onChange={e => setInquiry({ ...inquiry, name: e.target.value })} required />
                            <input style={st.modalInput} placeholder="Email Address" type="email" value={inquiry.email} onChange={e => setInquiry({ ...inquiry, email: e.target.value })} required />
                            <input style={st.modalInput} placeholder="Phone Number" value={inquiry.phone} onChange={e => setInquiry({ ...inquiry, phone: e.target.value })} required />
                            <textarea style={{ ...st.modalInput, height: '80px', resize: 'vertical' }} placeholder="Message (Optional)" value={inquiry.message} onChange={e => setInquiry({ ...inquiry, message: e.target.value })} />
                            {msg && <div style={{ textAlign: 'center', padding: '10px', borderRadius: '8px', fontSize: '13px', marginBottom: '12px', background: msg.includes('success') ? 'rgba(46,204,113,0.15)' : 'rgba(231,76,60,0.15)', color: msg.includes('success') ? '#2ecc71' : '#e74c3c' }}>{msg}</div>}
                            <button type="submit" style={{ ...st.primaryBtn, width: '100%', padding: '14px' }} disabled={sending}>{sending ? 'Sending...' : 'Send Inquiry'}</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function DetailCard({ title, items }) {
    const filtered = items.filter(i => i.value != null && i.value !== '' && i.value !== '—');
    if (filtered.length === 0) return null;
    return (
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #1a1a1a', borderRadius: '12px', padding: '20px' }}>
            <h3 style={{ color: '#d4af37', fontSize: '14px', margin: '0 0 16px', fontWeight: 600, letterSpacing: '0.5px' }}>{title}</h3>
            {filtered.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <span style={{ fontSize: '13px', color: '#888' }}>{item.label}</span>
                    <span style={{ fontSize: '13px', color: '#fff', fontWeight: 500 }}>{item.value}</span>
                </div>
            ))}
        </div>
    );
}

const st = {
    page: { minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: "'Inter', 'Segoe UI', sans-serif", paddingBottom: '80px' },
    hero: { display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '40px', padding: '24px 60px', maxWidth: '1400px', margin: '0 auto' },
    gallerySection: {},
    mainImageWrap: { position: 'relative', borderRadius: '16px', overflow: 'hidden', background: '#111' },
    mainImage: { width: '100%', height: '440px', objectFit: 'cover', display: 'block' },
    imageOverlay: { position: 'absolute', top: '16px', left: '16px', display: 'flex', gap: '8px' },
    conditionBadge: { background: 'rgba(212,175,55,0.9)', color: '#000', padding: '6px 14px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 },
    statusBadge: { color: '#fff', padding: '6px 14px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 },
    thumbStrip: { display: 'flex', gap: '8px', marginTop: '12px', overflowX: 'auto', paddingBottom: '4px' },
    thumb: { width: '72px', height: '52px', borderRadius: '8px', objectFit: 'cover', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0 },
    quickInfo: { display: 'flex', flexDirection: 'column', justifyContent: 'center' },
    breadcrumb: { fontSize: '12px', marginBottom: '12px' },
    carTitle: { fontSize: '30px', fontWeight: 700, margin: '0 0 8px', letterSpacing: '-0.5px' },
    price: { fontSize: '28px', color: '#d4af37', fontWeight: 700, marginBottom: '16px' },
    highlightsRow: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' },
    highlightChip: { padding: '5px 14px', borderRadius: '20px', border: '1px solid rgba(46,204,113,0.3)', background: 'rgba(46,204,113,0.08)', color: '#2ecc71', fontSize: '11px', fontWeight: 500 },
    quickSpecsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '8px' },
    quickSpecItem: { display: 'flex', gap: '10px', alignItems: 'center', padding: '10px 12px', background: 'rgba(255,255,255,0.03)', border: '1px solid #1a1a1a', borderRadius: '10px' },
    ctaRow: { display: 'flex', gap: '12px', marginTop: '24px' },
    primaryBtn: { background: 'linear-gradient(135deg, #d4af37, #f2d680)', border: 'none', borderRadius: '10px', padding: '12px 28px', fontWeight: 600, fontSize: '14px', color: '#000', cursor: 'pointer', transition: 'all 0.2s' },
    secondaryBtn: { background: 'transparent', border: '2px solid #d4af37', borderRadius: '10px', padding: '12px 28px', fontWeight: 600, fontSize: '14px', color: '#d4af37', cursor: 'pointer', transition: 'all 0.2s' },
    sectionNav: { display: 'flex', gap: '4px', padding: '0 60px', maxWidth: '1400px', margin: '0 auto', borderBottom: '1px solid #1a1a1a', paddingBottom: '0' },
    sectionTab: { background: 'transparent', border: 'none', borderBottom: '2px solid transparent', padding: '14px 20px', color: '#777', cursor: 'pointer', fontSize: '13px', fontWeight: 500, display: 'flex', gap: '6px', alignItems: 'center', transition: 'all 0.2s' },
    sectionTabActive: { color: '#d4af37', borderBottomColor: '#d4af37' },
    contentArea: { padding: '32px 60px', maxWidth: '1400px', margin: '0 auto' },
    sectionTitle: { fontSize: '22px', fontWeight: 700, marginBottom: '24px', color: '#fff' },
    subTitle: { fontSize: '15px', fontWeight: 600, color: '#ccc', marginBottom: '12px' },
    descText: { fontSize: '14px', lineHeight: '1.7', color: '#aaa', maxWidth: '800px', marginBottom: '28px' },
    detailGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' },
    perfHero: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' },
    perfStatCard: { background: 'rgba(255,255,255,0.02)', border: '1px solid #1a1a1a', borderRadius: '12px', padding: '28px 20px', textAlign: 'center' },
    featureChipGrid: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
    featureChip: { padding: '8px 16px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid #1a1a1a', color: '#ccc', fontSize: '12px', fontWeight: 500 },
    safetyGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' },
    safetyCard: { background: 'rgba(255,255,255,0.02)', border: '1px solid #1a1a1a', borderRadius: '12px', padding: '20px', textAlign: 'center' },
    floatingCta: { position: 'fixed', bottom: 0, left: 0, right: 0, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(10px)', borderTop: '1px solid #1a1a1a', padding: '14px 60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100 },
    modalBackdrop: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 900 },
    modal: { background: '#111', border: '1px solid #222', borderRadius: '16px', width: '460px', maxWidth: '95vw', padding: '28px', position: 'relative', boxShadow: '0 25px 60px rgba(0,0,0,0.8)' },
    closeBtn: { position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#666', fontSize: '18px', cursor: 'pointer' },
    modalInput: { width: '100%', padding: '12px 14px', borderRadius: '8px', border: '1px solid #2a2a2a', background: '#0a0a0a', color: '#fff', fontSize: '13px', marginBottom: '10px', boxSizing: 'border-box' },
};
