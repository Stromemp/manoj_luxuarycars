import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = 'http://localhost:8080/api/auth';
const brands = ['BMW', 'Audi', 'Mercedes-Benz', 'Porsche', 'Ferrari', 'Lamborghini', 'Rolls-Royce', 'Bentley', 'McLaren', 'Aston Martin', 'Bugatti', 'Maserati'];
const models = {
  'BMW': ['X5', 'M5', '7 Series', 'X7', 'i7', 'XM'], 'Audi': ['A6', 'A8', 'Q7', 'Q8', 'RS7', 'e-tron GT'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLE', 'AMG GT', 'Maybach'], 'Porsche': ['911', 'Panamera', 'Cayenne', 'Taycan', '718 Cayman'],
  'Ferrari': ['F8', '812', 'SF90', 'Roma', '296 GTB', 'Purosangue'], 'Lamborghini': ['Huracán', 'Aventador', 'Urus', 'Revuelto'],
  'Rolls-Royce': ['Phantom', 'Ghost', 'Wraith', 'Cullinan', 'Spectre'], 'Bentley': ['Continental GT', 'Flying Spur', 'Bentayga'],
  'McLaren': ['720S', '765LT', 'Artura', 'GT', 'W1'], 'Aston Martin': ['DB12', 'Vantage', 'DBS', 'DBX'],
  'Bugatti': ['Chiron', 'Mistral', 'Tourbillon'], 'Maserati': ['MC20', 'Grecale', 'GranTurismo']
};
const colors = ['Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 'Yellow', 'Gold', 'Green', 'Orange'];
const carTypes = ['SUV', 'Sedan', 'Coupe', 'Sports', 'Convertible', 'Grand Tourer', 'Hypercar'];
const fuelTypes = ['Gasoline', 'Diesel', 'Electric', 'Hybrid'];
const featuresList = ['Sunroof', 'Navigation', 'Heated Seats', 'Leather Interior', 'Carbon Fiber', 'Night Vision', 'Massage Seats', 'Bang & Olufsen Audio', 'Head-Up Display', 'Adaptive Cruise Control'];
const timelines = ['Immediately', '1-3 Months', '3-6 Months', 'Just Browsing'];
const purposes = ['Personal', 'Business', 'Gift', 'Collection', 'Investment'];

export default function UserDashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({ fullName: '', email: '', phone: '' });
  const [notifications, setNotifications] = useState({
    emailNotifications: true, smsNotifications: false, newCarAlerts: true, priceDropAlerts: true, newsletterSubscribed: true
  });
  const [prefs, setPrefs] = useState({
    preferredBrands: [], preferredModels: [], preferredCarTypes: [], preferredColors: [],
    preferredFuelTypes: [], minimumHorsepower: '', budgetMin: '', budgetMax: '',
    preferredFeatures: [], purchaseTimeline: '', purchasePurpose: ''
  });
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId || !localStorage.getItem('token')) { navigate('/login'); return; }
    fetchProfile(); fetchPreferences();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API}/profile/${userId}`);
      setProfile({ fullName: res.data.fullName, email: res.data.email, phone: res.data.phone || '' });
      setNotifications({
        emailNotifications: res.data.emailNotifications, smsNotifications: res.data.smsNotifications,
        newCarAlerts: res.data.newCarAlerts, priceDropAlerts: res.data.priceDropAlerts, newsletterSubscribed: res.data.newsletterSubscribed
      });
    } catch { }
  };

  const fetchPreferences = async () => {
    try {
      const res = await axios.get(`${API}/preferences/${userId}`);
      const d = res.data;
      setPrefs({
        preferredBrands: d.preferredBrands ? d.preferredBrands.split(',') : [],
        preferredModels: d.preferredModels ? d.preferredModels.split(',') : [],
        preferredCarTypes: d.preferredCarTypes ? d.preferredCarTypes.split(',') : [],
        preferredColors: d.preferredColors ? d.preferredColors.split(',') : [],
        preferredFuelTypes: d.preferredFuelTypes ? d.preferredFuelTypes.split(',') : [],
        minimumHorsepower: d.minimumHorsepower || '', budgetMin: d.budgetMin || '', budgetMax: d.budgetMax || '',
        preferredFeatures: d.preferredFeatures ? d.preferredFeatures.split(',') : [],
        purchaseTimeline: d.purchaseTimeline || '', purchasePurpose: d.purchasePurpose || ''
      });
    } catch { }
  };

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  const saveProfile = async () => {
    setLoading(true);
    try {
      await axios.put(`${API}/profile/${userId}`, profile);
      localStorage.setItem('fullName', profile.fullName);
      localStorage.setItem('email', profile.email);
      showMsg('Profile updated successfully');
    } catch { showMsg('Failed to update profile', 'error'); }
    finally { setLoading(false); }
  };

  const saveNotifications = async () => {
    setLoading(true);
    try {
      await axios.put(`${API}/notifications/${userId}`, notifications);
      showMsg('Notification settings updated');
    } catch { showMsg('Failed to update settings', 'error'); }
    finally { setLoading(false); }
  };

  const savePreferences = async () => {
    setLoading(true);
    try {
      await axios.put(`${API}/preferences/${userId}`, {
        preferredBrands: prefs.preferredBrands.join(','), preferredModels: prefs.preferredModels.join(','),
        preferredCarTypes: prefs.preferredCarTypes.join(','), preferredColors: prefs.preferredColors.join(','),
        preferredFuelTypes: prefs.preferredFuelTypes.join(','),
        minimumHorsepower: prefs.minimumHorsepower ? parseInt(prefs.minimumHorsepower) : null,
        budgetMin: prefs.budgetMin ? parseInt(prefs.budgetMin) : null,
        budgetMax: prefs.budgetMax ? parseInt(prefs.budgetMax) : null,
        preferredFeatures: prefs.preferredFeatures.join(','),
        purchaseTimeline: prefs.purchaseTimeline, purchasePurpose: prefs.purchasePurpose
      });
      showMsg('Preferences updated successfully');
    } catch { showMsg('Failed to update preferences', 'error'); }
    finally { setLoading(false); }
  };

  const toggleArray = (key, val) => {
    setPrefs(p => ({ ...p, [key]: p[key].includes(val) ? p[key].filter(v => v !== val) : [...p[key], val] }));
  };

  const getAvailableModels = () => {
    let m = [];
    prefs.preferredBrands.forEach(b => { if (models[b]) m.push(...models[b]); });
    return [...new Set(m)];
  };

  const ChipSelect = ({ label, items, selectedKey }) => (
    <div style={s.chipSection}>
      <label style={s.chipLabel}>{label} <span style={s.chipCount}>({prefs[selectedKey].length} selected)</span></label>
      <div style={s.chipContainer}>
        {items.map(item => (
          <button key={item} type="button"
            style={{ ...s.chip, ...(prefs[selectedKey].includes(item) ? s.chipActive : {}) }}
            onClick={() => toggleArray(selectedKey, item)}>
            {item}{prefs[selectedKey].includes(item) && <span style={{ fontSize: '10px' }}> ✓</span>}
          </button>
        ))}
      </div>
    </div>
  );

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'preferences', label: 'Preferences', icon: '🚗' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' }
  ];

  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.container}>
        <div style={s.sidebar}>
          <div style={s.userInfo}>
            <div style={s.avatar}>{profile.fullName ? profile.fullName.charAt(0).toUpperCase() : '?'}</div>
            <h3 style={s.userName}>{profile.fullName || 'Loading...'}</h3>
            <p style={s.userEmail}>{profile.email}</p>
          </div>
          {tabs.map(tab => (
            <button key={tab.id} style={{ ...s.tabBtn, ...(activeTab === tab.id ? s.tabActive : {}) }}
              onClick={() => setActiveTab(tab.id)}>
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        <div style={s.content}>
          {msg.text && (
            <div style={{ ...s.toast, borderLeft: msg.type === 'success' ? '4px solid #d4af37' : '4px solid #e74c3c' }}>{msg.text}</div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h2 style={s.title}>Personal Information</h2>
              <p style={s.subtitle}>Manage your account details</p>
              <div style={s.formGrid}>
                <div style={s.field}>
                  <label style={s.label}>Full Name</label>
                  <input style={s.input} value={profile.fullName} onChange={e => setProfile({ ...profile, fullName: e.target.value })} />
                </div>
                <div style={s.field}>
                  <label style={s.label}>Email</label>
                  <input style={s.input} type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
                </div>
                <div style={s.field}>
                  <label style={s.label}>Phone</label>
                  <input style={s.input} value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} />
                </div>
              </div>
              <button style={s.saveBtn} onClick={saveProfile} disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div>
              <h2 style={s.title}>Car Preferences</h2>
              <p style={s.subtitle}>Update your taste — select multiple options</p>
              <ChipSelect label="Preferred Brands" items={brands} selectedKey="preferredBrands" />
              {prefs.preferredBrands.length > 0 && <ChipSelect label="Preferred Models" items={getAvailableModels()} selectedKey="preferredModels" />}
              <ChipSelect label="Body Types" items={carTypes} selectedKey="preferredCarTypes" />
              <ChipSelect label="Colors" items={colors} selectedKey="preferredColors" />
              <ChipSelect label="Fuel Types" items={fuelTypes} selectedKey="preferredFuelTypes" />
              <ChipSelect label="Desired Features" items={featuresList} selectedKey="preferredFeatures" />
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={s.label}>Min Horsepower</label>
                  <input style={s.input} type="number" value={prefs.minimumHorsepower} onChange={e => setPrefs({ ...prefs, minimumHorsepower: e.target.value })} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={s.label}>Budget Min ($)</label>
                  <input style={s.input} type="number" value={prefs.budgetMin} onChange={e => setPrefs({ ...prefs, budgetMin: e.target.value })} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={s.label}>Budget Max ($)</label>
                  <input style={s.input} type="number" value={prefs.budgetMax} onChange={e => setPrefs({ ...prefs, budgetMax: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={s.chipLabel}>Purchase Timeline</label>
                  <div style={s.chipContainer}>
                    {timelines.map(t => (
                      <button key={t} type="button" style={{ ...s.chip, ...(prefs.purchaseTimeline === t ? s.chipActive : {}) }}
                        onClick={() => setPrefs({ ...prefs, purchaseTimeline: t })}>{t}</button>
                    ))}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={s.chipLabel}>Purpose</label>
                  <div style={s.chipContainer}>
                    {purposes.map(p => (
                      <button key={p} type="button" style={{ ...s.chip, ...(prefs.purchasePurpose === p ? s.chipActive : {}) }}
                        onClick={() => setPrefs({ ...prefs, purchasePurpose: p })}>{p}</button>
                    ))}
                  </div>
                </div>
              </div>
              <button style={s.saveBtn} onClick={savePreferences} disabled={loading}>{loading ? 'Saving...' : 'Save Preferences'}</button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h2 style={s.title}>Notification Settings</h2>
              <p style={s.subtitle}>Control how we communicate with you</p>
              {[
                { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email' },
                { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Get text message alerts' },
                { key: 'newCarAlerts', label: 'New Car Alerts', desc: 'Be notified when cars matching your preferences are added' },
                { key: 'priceDropAlerts', label: 'Price Drop Alerts', desc: 'Get notified about price reductions' },
                { key: 'newsletterSubscribed', label: 'Newsletter', desc: 'Weekly luxury car news and insights' }
              ].map(item => (
                <div key={item.key} style={s.notifRow}>
                  <div>
                    <div style={s.notifLabel}>{item.label}</div>
                    <div style={s.notifDesc}>{item.desc}</div>
                  </div>
                  <label style={s.toggle}>
                    <input type="checkbox" checked={notifications[item.key]}
                      onChange={e => setNotifications({ ...notifications, [item.key]: e.target.checked })}
                      style={{ display: 'none' }} />
                    <span style={{ ...s.toggleTrack, ...(notifications[item.key] ? s.toggleOn : {}) }}>
                      <span style={{ ...s.toggleThumb, ...(notifications[item.key] ? s.thumbOn : {}) }}></span>
                    </span>
                  </label>
                </div>
              ))}
              <button style={s.saveBtn} onClick={saveNotifications} disabled={loading}>{loading ? 'Saving...' : 'Save Settings'}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: "'Inter', sans-serif", paddingTop: '80px' },
  container: { maxWidth: '1100px', margin: '0 auto', padding: '40px 20px', display: 'flex', gap: '30px' },
  sidebar: { width: '260px', flexShrink: 0, background: '#111', border: '1px solid #222', borderRadius: '12px', padding: '24px', height: 'fit-content', position: 'sticky', top: '100px' },
  userInfo: { textAlign: 'center', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #222' },
  avatar: { width: '70px', height: '70px', borderRadius: '50%', background: 'linear-gradient(135deg, #d4af37, #f2d680)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold', color: '#000', margin: '0 auto 12px' },
  userName: { margin: 0, fontSize: '16px', fontWeight: '600' },
  userEmail: { margin: '4px 0 0', fontSize: '12px', color: '#777' },
  tabBtn: { display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '12px 16px', background: 'transparent', border: 'none', color: '#999', cursor: 'pointer', fontSize: '14px', borderRadius: '8px', marginBottom: '4px', textAlign: 'left', transition: 'all 0.2s' },
  tabActive: { background: 'rgba(212,175,55,0.1)', color: '#d4af37' },
  content: { flex: 1, background: '#111', border: '1px solid #222', borderRadius: '12px', padding: '30px' },
  title: { margin: '0 0 4px', fontSize: '22px', fontWeight: '600' },
  subtitle: { color: '#777', fontSize: '13px', marginBottom: '24px' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' },
  field: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '11px', color: '#888', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '500' },
  input: { padding: '10px 12px', borderRadius: '8px', border: '1px solid #2a2a2a', background: '#0a0a0a', color: '#fff', fontSize: '13px', boxSizing: 'border-box', width: '100%' },
  saveBtn: { background: 'linear-gradient(135deg, #d4af37, #f2d680)', border: 'none', borderRadius: '8px', padding: '12px 32px', fontWeight: '600', fontSize: '13px', color: '#000', cursor: 'pointer', marginTop: '8px' },
  toast: { background: 'rgba(20,20,20,0.95)', padding: '12px 20px', borderRadius: '8px', color: '#fff', fontSize: '13px', marginBottom: '20px' },
  // Notification toggles
  notifRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #1a1a1a' },
  notifLabel: { fontSize: '14px', fontWeight: '500', marginBottom: '2px' },
  notifDesc: { fontSize: '12px', color: '#777' },
  toggle: { cursor: 'pointer' },
  toggleTrack: { display: 'block', width: '44px', height: '24px', borderRadius: '12px', background: '#333', position: 'relative', transition: 'background 0.3s' },
  toggleOn: { background: '#d4af37' },
  toggleThumb: { position: 'absolute', top: '2px', left: '2px', width: '20px', height: '20px', borderRadius: '50%', background: '#fff', transition: 'left 0.3s' },
  thumbOn: { left: '22px' },
  // Chips
  chipSection: { marginBottom: '16px' },
  chipLabel: { display: 'block', fontSize: '12px', color: '#d4af37', marginBottom: '8px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' },
  chipCount: { color: '#777', fontWeight: '400', fontSize: '11px', textTransform: 'none' },
  chipContainer: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  chip: { padding: '6px 14px', borderRadius: '20px', border: '1px solid #444', background: 'rgba(255,255,255,0.05)', color: '#ccc', cursor: 'pointer', fontSize: '12px', transition: 'all 0.2s' },
  chipActive: { background: 'rgba(212,175,55,0.2)', borderColor: '#d4af37', color: '#d4af37' }
};
