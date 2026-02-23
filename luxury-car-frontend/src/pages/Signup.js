import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import carImage from '../assets/mclaren-w1-orange-side-profile.jpg';

const brands = ['BMW', 'Audi', 'Mercedes-Benz', 'Porsche', 'Ferrari', 'Lamborghini', 'Rolls-Royce', 'Bentley', 'McLaren', 'Aston Martin', 'Bugatti', 'Maserati'];
const models = {
  'BMW': ['X5', 'M5', '7 Series', 'X7', 'i7', 'XM'],
  'Audi': ['A6', 'A8', 'Q7', 'Q8', 'RS7', 'e-tron GT'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLE', 'AMG GT', 'Maybach'],
  'Porsche': ['911', 'Panamera', 'Cayenne', 'Taycan', '718 Cayman'],
  'Ferrari': ['F8', '812', 'SF90', 'Roma', '296 GTB', 'Purosangue'],
  'Lamborghini': ['Huracán', 'Aventador', 'Urus', 'Revuelto'],
  'Rolls-Royce': ['Phantom', 'Ghost', 'Wraith', 'Cullinan', 'Spectre'],
  'Bentley': ['Continental GT', 'Flying Spur', 'Bentayga'],
  'McLaren': ['720S', '765LT', 'Artura', 'GT', 'W1'],
  'Aston Martin': ['DB12', 'Vantage', 'DBS', 'DBX'],
  'Bugatti': ['Chiron', 'Mistral', 'Tourbillon'],
  'Maserati': ['MC20', 'Grecale', 'GranTurismo']
};
const colors = ['Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 'Yellow', 'Gold', 'Green', 'Orange'];
const carTypes = ['SUV', 'Sedan', 'Coupe', 'Sports', 'Convertible', 'Grand Tourer', 'Hypercar'];
const fuelTypes = ['Gasoline', 'Diesel', 'Electric', 'Hybrid'];
const featuresList = ['Sunroof', 'Navigation', 'Heated Seats', 'Leather Interior', 'Carbon Fiber', 'Night Vision', 'Massage Seats', 'Bang & Olufsen Audio', 'Head-Up Display', 'Adaptive Cruise Control'];
const timelines = ['Immediately', '1-3 Months', '3-6 Months', 'Just Browsing'];
const purposes = ['Personal', 'Business', 'Gift', 'Collection', 'Investment'];

export default function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState(null);
  const [basicData, setBasicData] = useState({ fullName: '', email: '', phone: '', password: '' });
  const [prefs, setPrefs] = useState({
    preferredBrands: [], preferredModels: [], preferredCarTypes: [], preferredColors: [],
    preferredFuelTypes: [], minimumHorsepower: '', budgetMin: '', budgetMax: '',
    preferredFeatures: [], purchaseTimeline: '', purchasePurpose: ''
  });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleArray = (key, val) => {
    setPrefs(p => ({
      ...p,
      [key]: p[key].includes(val) ? p[key].filter(v => v !== val) : [...p[key], val]
    }));
  };

  const getAvailableModels = () => {
    let m = [];
    prefs.preferredBrands.forEach(b => { if (models[b]) m.push(...models[b]); });
    return [...new Set(m)];
  };

  const handleBasicSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setMsg('Creating account...');
    try {
      const res = await axios.post('http://localhost:8080/api/auth/register', {
        fullName: basicData.fullName, email: basicData.email,
        phone: basicData.phone, password: basicData.password
      });
      setUserId(res.data.userId);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.userId);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('fullName', res.data.fullName);
      localStorage.setItem('email', res.data.email);
      setMsg(''); setStep(2);
    } catch (err) {
      setMsg(err.response?.data?.error || 'Registration failed.');
    } finally { setLoading(false); }
  };

  const handlePrefsSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setMsg('Saving preferences...');
    try {
      await axios.post('http://localhost:8080/api/auth/preferences', {
        user: { id: userId },
        preferredBrands: prefs.preferredBrands.join(','),
        preferredModels: prefs.preferredModels.join(','),
        preferredCarTypes: prefs.preferredCarTypes.join(','),
        preferredColors: prefs.preferredColors.join(','),
        preferredFuelTypes: prefs.preferredFuelTypes.join(','),
        minimumHorsepower: prefs.minimumHorsepower ? parseInt(prefs.minimumHorsepower) : null,
        budgetMin: prefs.budgetMin ? parseInt(prefs.budgetMin) : null,
        budgetMax: prefs.budgetMax ? parseInt(prefs.budgetMax) : null,
        preferredFeatures: prefs.preferredFeatures.join(','),
        purchaseTimeline: prefs.purchaseTimeline,
        purchasePurpose: prefs.purchasePurpose
      });
      setMsg(''); setStep(3);
    } catch (err) {
      setMsg(err.response?.data?.error || 'Error saving preferences.');
    } finally { setLoading(false); }
  };

  const ChipSelect = ({ label, items, selectedKey }) => (
    <div style={st.chipSection}>
      <label style={st.chipLabel}>{label} <span style={st.chipCount}>({prefs[selectedKey].length} selected)</span></label>
      <div style={st.chipContainer}>
        {items.map(item => (
          <button key={item} type="button"
            style={{ ...st.chip, ...(prefs[selectedKey].includes(item) ? st.chipActive : {}) }}
            onClick={() => toggleArray(selectedKey, item)}>
            {item}
            {prefs[selectedKey].includes(item) && <span style={st.chipCheck}> ✓</span>}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={st.page}>
      <div style={st.overlay}></div>
      <div style={st.card}>
        {step === 1 && (
          <>
            <h1 style={st.brand}>LUXURY CARS</h1>
            <p style={st.stepInd}>Step 1 of 2 · Basic Information</p>
            <form onSubmit={handleBasicSubmit}>
              <input style={st.input} placeholder="Full Name" value={basicData.fullName} onChange={e => setBasicData({ ...basicData, fullName: e.target.value })} required />
              <input type="email" style={st.input} placeholder="Email Address" value={basicData.email} onChange={e => setBasicData({ ...basicData, email: e.target.value })} required />
              <input style={st.input} placeholder="Phone Number" value={basicData.phone} onChange={e => setBasicData({ ...basicData, phone: e.target.value })} required />
              <input type="password" style={st.input} placeholder="Password (min 6 characters)" minLength={6} value={basicData.password} onChange={e => setBasicData({ ...basicData, password: e.target.value })} required />
              <button style={st.button} disabled={loading}>{loading ? 'Creating Account...' : 'Next →'}</button>
            </form>
            {msg && <div style={st.message}>{msg}</div>}
            <p style={st.sw}>Already registered? <span style={st.link} onClick={() => navigate('/login')}>Login</span></p>
          </>
        )}

        {step === 2 && (
          <>
            <h1 style={st.brand}>LUXURY CARS</h1>
            <p style={st.stepInd}>Step 2 of 2 · Your Preferences</p>
            <p style={st.hint}>Select multiple options that match your taste</p>
            <form onSubmit={handlePrefsSubmit}>
              <ChipSelect label="Preferred Brands" items={brands} selectedKey="preferredBrands" />
              {prefs.preferredBrands.length > 0 && (
                <ChipSelect label="Preferred Models" items={getAvailableModels()} selectedKey="preferredModels" />
              )}
              <ChipSelect label="Body Types" items={carTypes} selectedKey="preferredCarTypes" />
              <ChipSelect label="Colors" items={colors} selectedKey="preferredColors" />
              <ChipSelect label="Fuel Types" items={fuelTypes} selectedKey="preferredFuelTypes" />
              <ChipSelect label="Desired Features" items={featuresList} selectedKey="preferredFeatures" />

              <div style={st.chipSection}>
                <label style={st.chipLabel}>Horsepower & Budget</label>
                <input style={st.input} type="number" placeholder="Minimum Horsepower (e.g. 500)" value={prefs.minimumHorsepower} onChange={e => setPrefs({ ...prefs, minimumHorsepower: e.target.value })} />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input style={{ ...st.input, flex: 1 }} type="number" placeholder="Budget Min ($)" min="500000" value={prefs.budgetMin} onChange={e => setPrefs({ ...prefs, budgetMin: e.target.value })} />
                  <input style={{ ...st.input, flex: 1 }} type="number" placeholder="Budget Max ($)" value={prefs.budgetMax} onChange={e => setPrefs({ ...prefs, budgetMax: e.target.value })} />
                </div>
              </div>

              <div style={st.chipSection}>
                <label style={st.chipLabel}>Purchase Timeline</label>
                <div style={st.chipContainer}>
                  {timelines.map(t => (
                    <button key={t} type="button"
                      style={{ ...st.chip, ...(prefs.purchaseTimeline === t ? st.chipActive : {}) }}
                      onClick={() => setPrefs({ ...prefs, purchaseTimeline: t })}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div style={st.chipSection}>
                <label style={st.chipLabel}>Purchase Purpose</label>
                <div style={st.chipContainer}>
                  {purposes.map(p => (
                    <button key={p} type="button"
                      style={{ ...st.chip, ...(prefs.purchasePurpose === p ? st.chipActive : {}) }}
                      onClick={() => setPrefs({ ...prefs, purchasePurpose: p })}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button type="button" style={{ ...st.button, background: '#444', flex: 1 }} onClick={() => setStep(1)}>← Back</button>
                <button style={{ ...st.button, flex: 2 }} disabled={loading}>{loading ? 'Saving...' : 'Complete Onboarding'}</button>
              </div>
            </form>
            {msg && <div style={st.message}>{msg}</div>}
          </>
        )}

        {step === 3 && (
          <div style={st.successBox}>
            <div style={{ fontSize: '60px', color: '#d4af37', marginBottom: '20px' }}>✓</div>
            <h2 style={{ color: '#d4af37', fontSize: '24px', marginBottom: '15px' }}>Welcome Aboard!</h2>
            <p style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6', marginBottom: '10px' }}>
              Your profile is set up. We'll match you with the perfect luxury car based on your preferences.
            </p>
            <p style={{ color: '#999', fontSize: '13px', marginBottom: '20px' }}>
              You can update your preferences at any time from your profile dashboard.
            </p>
            <button style={st.button} onClick={() => navigate('/')}>Explore Collection</button>
            <button style={{ ...st.button, background: 'transparent', border: '1px solid #d4af37', color: '#d4af37', marginTop: '10px' }} onClick={() => navigate('/dashboard')}>Go to My Profile</button>
          </div>
        )}
      </div>
    </div>
  );
}

const st = {
  page: { height: '100vh', width: '100vw', backgroundImage: `url(${carImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'Poppins, sans-serif', overflow: 'auto' },
  overlay: { position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.3) 100%)', backdropFilter: 'blur(1px)' },
  card: { position: 'relative', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', padding: '35px', width: '480px', maxHeight: '92vh', overflowY: 'auto', borderRadius: '18px', boxShadow: '0 25px 60px rgba(0,0,0,0.9)', textAlign: 'center' },
  brand: { color: '#d4af37', letterSpacing: '3px', fontSize: '26px', marginBottom: '5px' },
  stepInd: { color: '#aaa', fontSize: '12px', marginBottom: '8px', fontStyle: 'italic' },
  hint: { color: '#888', fontSize: '11px', marginBottom: '18px' },
  input: { width: '100%', padding: '11px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #333', background: '#111', color: '#fff', fontSize: '13px', boxSizing: 'border-box' },
  button: { width: '100%', padding: '12px', background: 'linear-gradient(135deg,#d4af37,#f2d680)', border: 'none', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px', fontSize: '14px', color: '#000' },
  message: { marginTop: '12px', color: '#d4af37', fontSize: '13px' },
  sw: { marginTop: '15px', color: '#aaa', fontSize: '12px' },
  link: { color: '#d4af37', cursor: 'pointer', fontWeight: 'bold' },
  successBox: { textAlign: 'center', padding: '20px' },
  chipSection: { marginBottom: '16px', textAlign: 'left' },
  chipLabel: { display: 'block', fontSize: '12px', color: '#d4af37', marginBottom: '8px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' },
  chipCount: { color: '#777', fontWeight: '400', fontSize: '11px', textTransform: 'none' },
  chipContainer: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  chip: { padding: '6px 14px', borderRadius: '20px', border: '1px solid #444', background: 'rgba(255,255,255,0.05)', color: '#ccc', cursor: 'pointer', fontSize: '12px', transition: 'all 0.2s' },
  chipActive: { background: 'rgba(212,175,55,0.2)', borderColor: '#d4af37', color: '#d4af37' },
  chipCheck: { fontSize: '10px' }
};
