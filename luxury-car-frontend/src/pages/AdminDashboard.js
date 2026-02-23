import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/admin.css';

const API = 'http://localhost:8080/api/cars';
const INQ_API = 'http://localhost:8080/api/inquiries';

const emptyCar = {
  brand: '', model: '', year: '', price: '', color: '', interiorColor: '',
  carType: '', horsepower: '', mileage: '', fuelType: '', transmission: '',
  numberOfDoors: '', numberOfSeats: '', drivetrain: '', engine: '', topSpeed: '',
  acceleration: '', torque: '', vin: '', stockNumber: '', condition: 'New',
  features: '', safetyFeatures: '', entertainmentFeatures: '', performanceFeatures: '',
  warranty: '', previousOwners: '', serviceHistory: '', accidentFree: true,
  description: '', highlights: '', status: 'Available', imageUrls: ['']
};

const brands = ['BMW', 'Audi', 'Mercedes-Benz', 'Porsche', 'Ferrari', 'Lamborghini', 'Rolls-Royce', 'Bentley', 'McLaren', 'Aston Martin', 'Bugatti', 'Maserati'];
const carTypes = ['SUV', 'Sedan', 'Coupe', 'Sports', 'Convertible', 'Grand Tourer', 'Hypercar', 'Hatchback', 'Wagon'];
const fuelTypes = ['Gasoline', 'Diesel', 'Electric', 'Hybrid'];
const transmissions = ['Automatic', 'Manual', 'Dual-Clutch', 'CVT'];
const drivetrains = ['AWD', 'RWD', 'FWD', '4WD'];
const colors = ['Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 'Yellow', 'Gold', 'Green', 'Orange', 'Brown', 'Purple'];
const statuses = ['Available', 'Sold', 'Reserved'];
const conditions = ['New', 'Certified Pre-Owned', 'Used'];
const serviceHistories = ['Full', 'Partial', 'None'];
const commonFeatures = ['Sunroof', 'Navigation', 'Heated Seats', 'Cooled Seats', 'Leather Interior', 'Carbon Fiber Trim', 'Massage Seats', 'Ambient Lighting', 'Keyless Entry', 'Power Trunk', 'Wireless Charging', 'Head-Up Display'];
const commonSafety = ['Adaptive Cruise Control', 'Lane Keep Assist', 'Blind Spot Monitor', 'Night Vision', '360° Camera', 'Parking Sensors', 'Auto Emergency Braking', 'Airbags (10+)'];
const commonEntertainment = ['Bang & Olufsen Audio', 'Burmester Sound', 'Bose Sound', 'Rear Entertainment', 'Apple CarPlay', 'Android Auto', 'Premium Audio', 'Dual Screens'];
const commonPerformance = ['Sport Exhaust', 'Adaptive Suspension', 'Carbon Ceramic Brakes', 'Launch Control', 'Active Aero', 'Sport Differential', 'Active Roll Bars', 'Performance Tires'];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('cars');
  const [cars, setCars] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [form, setForm] = useState({ ...emptyCar });
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formTab, setFormTab] = useState('basic');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [responseMsg, setResponseMsg] = useState('');
  const [inqFilter, setInqFilter] = useState('all');

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'ADMIN') { navigate('/admin/login'); return; }
    fetchCars(); fetchInquiries();
  }, []);

  const fetchCars = async () => { try { const res = await axios.get(API); setCars(res.data); } catch { } };
  const fetchInquiries = async () => { try { const res = await axios.get(INQ_API); setInquiries(res.data); } catch { } };

  const showToast = (text, type = 'success') => {
    setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const priceVal = form.price ? parseFloat(form.price) : 0;
    if (priceVal < 500000) { showToast('Price must be $500,000 or above', 'error'); return; }
    setLoading(true);
    const payload = {
      ...form,
      year: form.year ? parseInt(form.year) : null,
      price: priceVal,
      horsepower: form.horsepower ? parseInt(form.horsepower) : null,
      mileage: form.mileage ? parseInt(form.mileage) : null,
      numberOfDoors: form.numberOfDoors ? parseInt(form.numberOfDoors) : null,
      numberOfSeats: form.numberOfSeats ? parseInt(form.numberOfSeats) : null,
      topSpeed: form.topSpeed ? parseInt(form.topSpeed) : null,
      torque: form.torque ? parseInt(form.torque) : null,
      previousOwners: form.previousOwners ? parseInt(form.previousOwners) : null,
      imageUrls: form.imageUrls.filter(u => u.trim() !== ''),
    };
    try {
      if (editId) { await axios.put(`${API}/${editId}`, payload); showToast('Car updated successfully'); }
      else { await axios.post(API, payload); showToast('Car added successfully'); }
      setForm({ ...emptyCar, imageUrls: [''] }); setEditId(null); setShowForm(false); fetchCars();
    } catch (err) {
      showToast(err.response?.data?.error || 'Operation failed', 'error');
    } finally { setLoading(false); }
  };

  const handleEdit = (car) => {
    const urls = car.images?.length > 0 ? car.images.map(img => img.imageUrl) : [''];
    setForm({
      brand: car.brand || '', model: car.model || '', year: car.year || '', price: car.price || '',
      color: car.color || '', interiorColor: car.interiorColor || '', carType: car.carType || '',
      horsepower: car.horsepower || '', mileage: car.mileage || '', fuelType: car.fuelType || '',
      transmission: car.transmission || '', numberOfDoors: car.numberOfDoors || '', numberOfSeats: car.numberOfSeats || '',
      drivetrain: car.drivetrain || '', engine: car.engine || '', topSpeed: car.topSpeed || '',
      acceleration: car.acceleration || '', torque: car.torque || '', vin: car.vin || '',
      stockNumber: car.stockNumber || '', condition: car.condition || 'New',
      features: car.features || '', safetyFeatures: car.safetyFeatures || '',
      entertainmentFeatures: car.entertainmentFeatures || '', performanceFeatures: car.performanceFeatures || '',
      warranty: car.warranty || '', previousOwners: car.previousOwners || '', serviceHistory: car.serviceHistory || '',
      accidentFree: car.accidentFree !== false, description: car.description || '',
      highlights: car.highlights || '', status: car.status || 'Available', imageUrls: urls
    });
    setEditId(car.id); setShowForm(true); setFormTab('basic');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this car permanently?')) return;
    try { await axios.delete(`${API}/${id}`); showToast('Car deleted'); fetchCars(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const handleLogout = () => {
    localStorage.clear(); navigate('/');
  };

  const addImageUrl = () => setForm({ ...form, imageUrls: [...form.imageUrls, ''] });
  const removeImageUrl = (idx) => { const u = form.imageUrls.filter((_, i) => i !== idx); setForm({ ...form, imageUrls: u.length ? u : [''] }); };
  const updateImageUrl = (idx, val) => { const u = [...form.imageUrls]; u[idx] = val; setForm({ ...form, imageUrls: u }); };

  const toggleFeature = (field, feat) => {
    const arr = form[field] ? form[field].split(',').filter(f => f.trim()) : [];
    const newArr = arr.includes(feat) ? arr.filter(f => f !== feat) : [...arr, feat];
    setForm({ ...form, [field]: newArr.join(',') });
  };
  const hasFeature = (field, feat) => form[field] ? form[field].split(',').includes(feat) : false;

  const updateInquiryStatus = async (id, status) => {
    try { await axios.put(`${INQ_API}/${id}/status`, { status }); fetchInquiries(); showToast('Status updated'); }
    catch { showToast('Failed to update status', 'error'); }
  };

  const sendResponse = async (inq) => {
    if (!responseMsg.trim()) return;
    try {
      await axios.post(`${INQ_API}/${inq.id}/respond`, { responseMessage: responseMsg, adminEmail: localStorage.getItem('email') });
      showToast('Response sent to customer'); setResponseMsg(''); setSelectedInquiry(null); fetchInquiries();
    } catch { showToast('Failed to send response', 'error'); }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try { await axios.delete(`${INQ_API}/${id}`); fetchInquiries(); showToast('Inquiry deleted'); }
    catch { showToast('Failed to delete', 'error'); }
  };

  const stats = {
    total: cars.length, available: cars.filter(c => c.status === 'Available').length,
    sold: cars.filter(c => c.status === 'Sold').length, reserved: cars.filter(c => c.status === 'Reserved').length,
    inquiries: inquiries.length, newInquiries: inquiries.filter(i => i.status === 'New').length
  };

  const filteredInquiries = inqFilter === 'all' ? inquiries : inquiries.filter(i => i.status === inqFilter);
  const formatPrice = (p) => p ? `$${Number(p).toLocaleString()}` : '—';

  useEffect(() => { if (msg.text) { const t = setTimeout(() => setMsg({ text: '', type: '' }), 3000); return () => clearTimeout(t); } }, [msg]);

  const FeatureChips = ({ label, field, items }) => (
    <div style={{ marginBottom: '14px' }}>
      <label style={cs.label}>{label}</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {items.map(f => (
          <button key={f} type="button"
            style={{ padding: '5px 12px', borderRadius: '16px', border: '1px solid ' + (hasFeature(field, f) ? '#d4af37' : '#333'), background: hasFeature(field, f) ? 'rgba(212,175,55,0.15)' : 'transparent', color: hasFeature(field, f) ? '#d4af37' : '#aaa', cursor: 'pointer', fontSize: '11px', transition: 'all 0.2s' }}
            onClick={() => toggleFeature(field, f)}>
            {f} {hasFeature(field, f) && '✓'}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="admin-page" style={cs.page}>
      <header style={cs.header}>
        <div style={cs.headerLeft}>
          <h1 style={cs.brand}>LUXURY CARS</h1>
          <span style={cs.subtitle}>Admin Dashboard</span>
        </div>
        <div style={cs.headerRight}>
          <button style={{ ...cs.navBtn, ...(activeSection === 'cars' ? cs.navActive : {}) }} onClick={() => setActiveSection('cars')}>🚗 Cars</button>
          <button style={{ ...cs.navBtn, ...(activeSection === 'inquiries' ? cs.navActive : {}) }} onClick={() => setActiveSection('inquiries')}>
            📩 Inquiries {stats.newInquiries > 0 && <span style={cs.badge}>{stats.newInquiries}</span>}
          </button>
          <button style={cs.addBtn} onClick={() => { setForm({ ...emptyCar, imageUrls: [''] }); setEditId(null); setShowForm(true); setFormTab('basic'); }}>+ Add Car</button>
          <button style={cs.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {msg.text && <div style={{ ...cs.toast, borderLeft: msg.type === 'success' ? '4px solid #d4af37' : '4px solid #e74c3c' }}>{msg.text}</div>}

      {/* Stats */}
      <div style={cs.statsGrid}>
        {[{ label: 'Total Cars', value: stats.total, icon: '🚗' }, { label: 'Available', value: stats.available, icon: '✅' },
          { label: 'Sold', value: stats.sold, icon: '💰' }, { label: 'Reserved', value: stats.reserved, icon: '📋' },
          { label: 'Total Inquiries', value: stats.inquiries, icon: '📩' }, { label: 'New Inquiries', value: stats.newInquiries, icon: '🔔' }
        ].map((st, i) => (
          <div className="stat-card" key={i} style={cs.statCard}>
            <div style={{ fontSize: '28px' }}>{st.icon}</div>
            <div><div style={{ fontSize: '24px', fontWeight: 700 }}>{st.value}</div><div style={{ fontSize: '11px', color: '#777', textTransform: 'uppercase', letterSpacing: '1px' }}>{st.label}</div></div>
          </div>
        ))}
      </div>

      {/* CARS SECTION */}
      {activeSection === 'cars' && (
        <div style={cs.tableContainer}>
          <div style={cs.tableHeader}><h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Cars Inventory</h2><span style={{ color: '#777', fontSize: '13px' }}>{cars.length} cars</span></div>
          {cars.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}><div style={{ fontSize: '48px', marginBottom: '16px' }}>🏎️</div><p style={{ color: '#888', fontSize: '15px' }}>No cars yet. Click "Add Car" to get started.</p></div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>
                  {['Brand', 'Model', 'Year', 'Price', 'Condition', 'Type', 'Engine', 'HP', 'Color', 'Status', 'Images', 'Actions'].map(h => (
                    <th key={h} style={cs.th}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {cars.map(car => (
                    <tr className="car-table-row" key={car.id} style={cs.tr}>
                      <td style={cs.td}><strong style={{ color: '#d4af37' }}>{car.brand}</strong></td>
                      <td style={cs.td}>{car.model}</td>
                      <td style={cs.td}>{car.year}</td>
                      <td style={cs.td}>{formatPrice(car.price)}</td>
                      <td style={cs.td}>{car.condition || '—'}</td>
                      <td style={cs.td}>{car.carType || '—'}</td>
                      <td style={cs.td}>{car.engine || '—'}</td>
                      <td style={cs.td}>{car.horsepower || '—'}</td>
                      <td style={cs.td}>{car.color || '—'}</td>
                      <td style={cs.td}><span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                        background: car.status === 'Available' ? 'rgba(46,204,113,0.15)' : car.status === 'Sold' ? 'rgba(231,76,60,0.15)' : 'rgba(241,196,15,0.15)',
                        color: car.status === 'Available' ? '#2ecc71' : car.status === 'Sold' ? '#e74c3c' : '#f1c40f' }}>{car.status}</span></td>
                      <td style={cs.td}>{car.images?.length > 0 ? (<div style={{ display: 'flex', gap: '4px' }}>
                        {car.images.slice(0, 2).map((img, i) => (<img key={i} src={img.imageUrl} alt="" style={{ width: 32, height: 32, borderRadius: 4, objectFit: 'cover', border: '1px solid #333' }} onError={e => { e.target.style.display = 'none'; }} />))}
                        {car.images.length > 2 && <span style={{ color: '#777', fontSize: '11px', alignSelf: 'center' }}>+{car.images.length - 2}</span>}
                      </div>) : '—'}</td>
                      <td style={cs.td}><div style={{ display: 'flex', gap: '6px' }}>
                        <button className="admin-btn-edit" style={cs.editBtn} onClick={() => handleEdit(car)}>✏️</button>
                        <button className="admin-btn-danger" style={cs.deleteBtn} onClick={() => handleDelete(car.id)}>🗑️</button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* INQUIRIES SECTION */}
      {activeSection === 'inquiries' && (
        <div style={cs.tableContainer}>
          <div style={cs.tableHeader}>
            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Customer Inquiries</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['all', 'New', 'In Progress', 'Responded', 'Closed'].map(f => (
                <button key={f} onClick={() => setInqFilter(f)}
                  style={{ padding: '5px 12px', borderRadius: '16px', border: '1px solid ' + (inqFilter === f ? '#d4af37' : '#333'), background: inqFilter === f ? 'rgba(212,175,55,0.15)' : 'transparent', color: inqFilter === f ? '#d4af37' : '#999', cursor: 'pointer', fontSize: '11px' }}>
                  {f === 'all' ? 'All' : f}
                </button>
              ))}
            </div>
          </div>
          {filteredInquiries.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px' }}><p style={{ color: '#888' }}>No inquiries found.</p></div>
          ) : (
            <div style={{ padding: '0 20px 20px' }}>
              {filteredInquiries.map(inq => (
                <div key={inq.id} style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '10px', padding: '18px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 600 }}>{inq.name} <span style={{ fontSize: '11px', color: '#777', fontWeight: 400 }}>#{inq.id}</span></div>
                      <div style={{ fontSize: '12px', color: '#999' }}>{inq.email} · {inq.phone}</div>
                      {inq.carDetails && <div style={{ fontSize: '12px', color: '#d4af37', marginTop: '4px' }}>🚗 {inq.carDetails}</div>}
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ fontSize: '10px', color: '#777' }}>{inq.createdAt}</span>
                      <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '10px', fontWeight: 600,
                        background: inq.status === 'New' ? 'rgba(52,152,219,0.15)' : inq.status === 'Responded' ? 'rgba(46,204,113,0.15)' : inq.status === 'Closed' ? 'rgba(149,165,166,0.15)' : 'rgba(241,196,15,0.15)',
                        color: inq.status === 'New' ? '#3498db' : inq.status === 'Responded' ? '#2ecc71' : inq.status === 'Closed' ? '#95a5a6' : '#f1c40f'
                      }}>{inq.status || 'New'}</span>
                      {inq.priority && <span style={{ padding: '3px 8px', borderRadius: '12px', fontSize: '10px',
                        background: inq.priority === 'High' ? 'rgba(231,76,60,0.15)' : 'rgba(149,165,166,0.1)', color: inq.priority === 'High' ? '#e74c3c' : '#999'
                      }}>{inq.priority}</span>}
                    </div>
                  </div>
                  {inq.inquiryType && inq.inquiryType !== 'General' && <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '6px' }}>Type: {inq.inquiryType}</div>}
                  <p style={{ fontSize: '13px', color: '#ccc', lineHeight: '1.5', margin: '0 0 12px' }}>{inq.message}</p>
                  {inq.adminNotes && <div style={{ fontSize: '12px', color: '#888', background: '#111', padding: '8px 12px', borderRadius: '6px', marginBottom: '12px' }}>📝 Admin Notes: {inq.adminNotes}</div>}
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <select style={{ ...cs.miniSelect }} value={inq.status || 'New'} onChange={e => updateInquiryStatus(inq.id, e.target.value)}>
                      <option value="New">New</option><option value="In Progress">In Progress</option><option value="Responded">Responded</option><option value="Closed">Closed</option>
                    </select>
                    <button style={cs.miniBtn} onClick={() => { setSelectedInquiry(inq); setResponseMsg(''); }}>✉️ Respond</button>
                    <button style={{ ...cs.miniBtn, color: '#e74c3c', borderColor: 'rgba(231,76,60,0.3)' }} onClick={() => deleteInquiry(inq.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* RESPOND MODAL */}
      {selectedInquiry && (
        <div style={cs.modalBackdrop} onClick={() => setSelectedInquiry(null)}>
          <div style={{ ...cs.modal, width: '500px' }} onClick={e => e.stopPropagation()}>
            <div style={cs.modalHeader}><h2 style={{ margin: 0, fontSize: '18px', color: '#d4af37' }}>Respond to {selectedInquiry.name}</h2><button style={cs.closeBtn} onClick={() => setSelectedInquiry(null)}>✕</button></div>
            <p style={{ color: '#888', fontSize: '13px', marginBottom: '12px' }}>Re: {selectedInquiry.carDetails || 'General Inquiry'}</p>
            <div style={{ background: '#0a0a0a', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px', color: '#aaa' }}>
              <strong>Original message:</strong><br />{selectedInquiry.message}
            </div>
            <textarea style={{ ...cs.input, height: '120px', resize: 'vertical' }} placeholder="Type your response..." value={responseMsg} onChange={e => setResponseMsg(e.target.value)} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
              <button style={cs.cancelBtn} onClick={() => setSelectedInquiry(null)}>Cancel</button>
              <button style={cs.submitBtn} onClick={() => sendResponse(selectedInquiry)}>Send Response</button>
            </div>
          </div>
        </div>
      )}

      {/* ADD/EDIT CAR MODAL */}
      {showForm && (
        <div className="modal-backdrop" style={cs.modalBackdrop} onClick={() => { setShowForm(false); setEditId(null); }}>
          <div style={{ ...cs.modal, width: '780px' }} onClick={e => e.stopPropagation()}>
            <div style={cs.modalHeader}>
              <h2 style={{ margin: 0, fontSize: '18px', color: '#d4af37' }}>{editId ? 'Edit Car' : 'Add New Car'}</h2>
              <button style={cs.closeBtn} onClick={() => { setShowForm(false); setEditId(null); }}>✕</button>
            </div>
            {/* Form Tabs */}
            <div style={{ display: 'flex', gap: '4px', marginBottom: '20px', borderBottom: '1px solid #222', paddingBottom: '12px' }}>
              {[{ id: 'basic', label: 'Basic Info' }, { id: 'specs', label: 'Specifications' }, { id: 'features', label: 'Features' }, { id: 'history', label: 'History & Docs' }, { id: 'media', label: 'Media' }].map(tab => (
                <button key={tab.id} onClick={() => setFormTab(tab.id)}
                  style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', background: formTab === tab.id ? 'rgba(212,175,55,0.15)' : 'transparent', color: formTab === tab.id ? '#d4af37' : '#777', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }}>
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* BASIC INFO TAB */}
              {formTab === 'basic' && (
                <div className="form-grid" style={cs.formGrid}>
                  <div style={cs.fieldGroup}><label style={cs.label}>Brand *</label><select className="admin-select" style={cs.select} value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} required><option value="">Select brand</option>{brands.map(b => <option key={b} value={b}>{b}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Model *</label><input className="admin-input" style={cs.input} placeholder="e.g. 911 GT3 RS" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} required /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Year *</label><input className="admin-input" style={cs.input} type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} required /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Price ($) * <span style={{ color: '#e74c3c', fontSize: '10px' }}>Min $500,000</span></label><input className="admin-input" style={cs.input} type="number" min="500000" placeholder="500000" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Condition</label><select className="admin-select" style={cs.select} value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })}>{conditions.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Body Type</label><select className="admin-select" style={cs.select} value={form.carType} onChange={e => setForm({ ...form, carType: e.target.value })}><option value="">Select type</option>{carTypes.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Exterior Color</label><select className="admin-select" style={cs.select} value={form.color} onChange={e => setForm({ ...form, color: e.target.value })}><option value="">Select</option>{colors.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Interior Color</label><select className="admin-select" style={cs.select} value={form.interiorColor} onChange={e => setForm({ ...form, interiorColor: e.target.value })}><option value="">Select</option>{['Black', 'Tan', 'White', 'Red', 'Brown', 'Gray', 'Cream', 'Blue'].map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Status</label><select className="admin-select" style={cs.select} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>{statuses.map(st => <option key={st} value={st}>{st}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Stock Number</label><input className="admin-input" style={cs.input} placeholder="e.g. LC-2024-001" value={form.stockNumber} onChange={e => setForm({ ...form, stockNumber: e.target.value })} /></div>
                  <div style={{ ...cs.fieldGroup, gridColumn: 'span 3' }}><label style={cs.label}>Key Highlights (comma-separated)</label><input className="admin-input" style={cs.input} placeholder="e.g. One Owner, Full Service History, Carbon Package" value={form.highlights} onChange={e => setForm({ ...form, highlights: e.target.value })} /></div>
                  <div style={{ ...cs.fieldGroup, gridColumn: 'span 3' }}><label style={cs.label}>Description</label><textarea className="admin-input" style={{ ...cs.input, height: '80px', resize: 'vertical' }} placeholder="Detailed description..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
                </div>
              )}

              {/* SPECS TAB */}
              {formTab === 'specs' && (
                <div className="form-grid" style={cs.formGrid}>
                  <div style={cs.fieldGroup}><label style={cs.label}>Engine</label><input className="admin-input" style={cs.input} placeholder="e.g. 4.0L Twin-Turbo V8" value={form.engine} onChange={e => setForm({ ...form, engine: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Horsepower</label><input className="admin-input" style={cs.input} type="number" placeholder="e.g. 620" value={form.horsepower} onChange={e => setForm({ ...form, horsepower: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Torque (lb-ft)</label><input className="admin-input" style={cs.input} type="number" placeholder="e.g. 553" value={form.torque} onChange={e => setForm({ ...form, torque: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Transmission</label><select className="admin-select" style={cs.select} value={form.transmission} onChange={e => setForm({ ...form, transmission: e.target.value })}><option value="">Select</option>{transmissions.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Drivetrain</label><select className="admin-select" style={cs.select} value={form.drivetrain} onChange={e => setForm({ ...form, drivetrain: e.target.value })}><option value="">Select</option>{drivetrains.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Fuel Type</label><select className="admin-select" style={cs.select} value={form.fuelType} onChange={e => setForm({ ...form, fuelType: e.target.value })}><option value="">Select</option>{fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Top Speed (mph)</label><input className="admin-input" style={cs.input} type="number" placeholder="e.g. 205" value={form.topSpeed} onChange={e => setForm({ ...form, topSpeed: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>0-60 Acceleration</label><input className="admin-input" style={cs.input} placeholder="e.g. 2.9s" value={form.acceleration} onChange={e => setForm({ ...form, acceleration: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Mileage</label><input className="admin-input" style={cs.input} type="number" placeholder="e.g. 1200" value={form.mileage} onChange={e => setForm({ ...form, mileage: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Doors</label><input className="admin-input" style={cs.input} type="number" placeholder="2" value={form.numberOfDoors} onChange={e => setForm({ ...form, numberOfDoors: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Seats</label><input className="admin-input" style={cs.input} type="number" placeholder="4" value={form.numberOfSeats} onChange={e => setForm({ ...form, numberOfSeats: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>VIN</label><input className="admin-input" style={cs.input} placeholder="Vehicle ID Number" value={form.vin} onChange={e => setForm({ ...form, vin: e.target.value })} /></div>
                </div>
              )}

              {/* FEATURES TAB */}
              {formTab === 'features' && (
                <div>
                  <FeatureChips label="Comfort & Convenience" field="features" items={commonFeatures} />
                  <FeatureChips label="Safety" field="safetyFeatures" items={commonSafety} />
                  <FeatureChips label="Entertainment" field="entertainmentFeatures" items={commonEntertainment} />
                  <FeatureChips label="Performance" field="performanceFeatures" items={commonPerformance} />
                </div>
              )}

              {/* HISTORY TAB */}
              {formTab === 'history' && (
                <div className="form-grid" style={cs.formGrid}>
                  <div style={cs.fieldGroup}><label style={cs.label}>Warranty</label><input className="admin-input" style={cs.input} placeholder="e.g. 4 years / 50,000 miles" value={form.warranty} onChange={e => setForm({ ...form, warranty: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Previous Owners</label><input className="admin-input" style={cs.input} type="number" placeholder="0" value={form.previousOwners} onChange={e => setForm({ ...form, previousOwners: e.target.value })} /></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Service History</label><select className="admin-select" style={cs.select} value={form.serviceHistory} onChange={e => setForm({ ...form, serviceHistory: e.target.value })}><option value="">Select</option>{serviceHistories.map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                  <div style={cs.fieldGroup}><label style={cs.label}>Accident Free</label><select className="admin-select" style={cs.select} value={form.accidentFree ? 'true' : 'false'} onChange={e => setForm({ ...form, accidentFree: e.target.value === 'true' })}><option value="true">Yes</option><option value="false">No</option></select></div>
                </div>
              )}

              {/* MEDIA TAB */}
              {formTab === 'media' && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <label style={cs.label}>Image URLs</label>
                    <button type="button" onClick={addImageUrl} style={{ background: 'transparent', border: '1px solid #d4af37', borderRadius: '6px', padding: '5px 14px', color: '#d4af37', cursor: 'pointer', fontSize: '11px', fontWeight: 600 }}>+ Add Image</button>
                  </div>
                  {form.imageUrls.map((url, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                      <input className="admin-input" style={{ ...cs.input, flex: 1, marginBottom: 0 }} placeholder={`Image URL ${idx + 1}`} value={url} onChange={e => updateImageUrl(idx, e.target.value)} />
                      {url && url.trim() && <img src={url} alt="" style={{ width: 36, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid #333', flexShrink: 0 }} onError={e => { e.target.style.display = 'none'; }} />}
                      {form.imageUrls.length > 1 && <button type="button" onClick={() => removeImageUrl(idx)} style={{ background: 'rgba(231,76,60,0.15)', border: '1px solid rgba(231,76,60,0.3)', borderRadius: '6px', padding: '6px 10px', color: '#e74c3c', cursor: 'pointer', fontSize: '12px', flexShrink: 0 }}>✕</button>}
                    </div>
                  ))}
                </div>
              )}

              <div style={cs.formActions}>
                <button type="button" style={cs.cancelBtn} onClick={() => { setShowForm(false); setEditId(null); }}>Cancel</button>
                <button className="admin-btn-primary" type="submit" style={cs.submitBtn} disabled={loading}>
                  {loading ? 'Saving...' : editId ? 'Update Car' : 'Add Car'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const cs = {
  page: { minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: "'Inter', 'Segoe UI', sans-serif", padding: '0 40px 40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', borderBottom: '1px solid #1a1a1a', marginBottom: '28px' },
  headerLeft: { display: 'flex', alignItems: 'baseline', gap: '16px' },
  brand: { color: '#d4af37', fontSize: '22px', letterSpacing: '3px', margin: 0, fontWeight: 700 },
  subtitle: { color: '#777', fontSize: '14px', fontWeight: 400 },
  headerRight: { display: 'flex', gap: '10px', alignItems: 'center' },
  navBtn: { background: 'transparent', border: '1px solid #333', borderRadius: '8px', padding: '9px 18px', color: '#999', cursor: 'pointer', fontSize: '13px', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px' },
  navActive: { borderColor: '#d4af37', color: '#d4af37', background: 'rgba(212,175,55,0.08)' },
  badge: { background: '#e74c3c', color: '#fff', fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '10px', marginLeft: '4px' },
  addBtn: { background: 'linear-gradient(135deg, #d4af37, #f2d680)', border: 'none', borderRadius: '8px', padding: '10px 22px', fontWeight: 600, fontSize: '13px', color: '#000', cursor: 'pointer' },
  logoutBtn: { background: 'transparent', border: '1px solid #333', borderRadius: '8px', padding: '10px 18px', color: '#999', cursor: 'pointer', fontSize: '13px' },
  toast: { position: 'fixed', top: '20px', right: '20px', background: 'rgba(20,20,20,0.95)', backdropFilter: 'blur(10px)', padding: '14px 24px', borderRadius: '8px', color: '#fff', fontSize: '13px', zIndex: 1000, boxShadow: '0 4px 20px rgba(0,0,0,0.5)' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px', marginBottom: '28px' },
  statCard: { background: 'rgba(255,255,255,0.03)', border: '1px solid #1a1a1a', borderRadius: '12px', padding: '18px', display: 'flex', alignItems: 'center', gap: '14px', transition: 'all 0.3s' },
  tableContainer: { background: 'rgba(255,255,255,0.02)', border: '1px solid #1a1a1a', borderRadius: '12px', overflow: 'hidden' },
  tableHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #1a1a1a' },
  th: { textAlign: 'left', padding: '12px 14px', fontSize: '10px', fontWeight: 600, color: '#777', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #1a1a1a', whiteSpace: 'nowrap' },
  tr: { borderBottom: '1px solid rgba(255,255,255,0.03)' },
  td: { padding: '12px 14px', fontSize: '12px', color: '#ccc', whiteSpace: 'nowrap' },
  editBtn: { background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', fontSize: '12px' },
  deleteBtn: { background: 'rgba(231,76,60,0.1)', border: '1px solid rgba(231,76,60,0.2)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', fontSize: '12px' },
  miniSelect: { padding: '5px 10px', borderRadius: '6px', border: '1px solid #333', background: '#111', color: '#ccc', fontSize: '11px', cursor: 'pointer' },
  miniBtn: { padding: '5px 12px', borderRadius: '6px', border: '1px solid #333', background: 'transparent', color: '#ccc', cursor: 'pointer', fontSize: '11px' },
  modalBackdrop: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 900 },
  modal: { background: '#111', border: '1px solid #222', borderRadius: '16px', maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto', padding: '28px', boxShadow: '0 25px 60px rgba(0,0,0,0.8)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  closeBtn: { background: 'transparent', border: 'none', color: '#666', fontSize: '18px', cursor: 'pointer', padding: '4px 8px' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' },
  fieldGroup: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '11px', color: '#888', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 500 },
  input: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #2a2a2a', background: '#0a0a0a', color: '#fff', fontSize: '13px', boxSizing: 'border-box', width: '100%' },
  select: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #2a2a2a', background: '#0a0a0a', color: '#fff', fontSize: '13px', cursor: 'pointer', boxSizing: 'border-box', width: '100%' },
  formActions: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #1a1a1a' },
  cancelBtn: { background: 'transparent', border: '1px solid #333', borderRadius: '8px', padding: '10px 24px', color: '#999', cursor: 'pointer', fontSize: '13px' },
  submitBtn: { background: 'linear-gradient(135deg, #d4af37, #f2d680)', border: 'none', borderRadius: '8px', padding: '10px 28px', fontWeight: 600, fontSize: '13px', color: '#000', cursor: 'pointer' },
};
