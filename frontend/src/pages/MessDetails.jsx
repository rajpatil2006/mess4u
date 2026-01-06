import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import './MessDetails.css'
import 'react-toastify/dist/ReactToastify.css'

function MessDetails({ token, user, onNavigate, onLogout }) {
  const [form, setForm] = useState({
    messName: '',
    messType: 'Veg',
    messContact: '',
    messLocation: '',
    messGMap: '',
    messImages: [],
    messCards: [],
  })
  const [uploadingImages, setUploadingImages] = useState(false)
  const [uploadingCards, setUploadingCards] = useState(false)
  const [loading, setLoading] = useState(false)
  const [list, setList] = useState([])
  const [showMapModal, setShowMapModal] = useState(false)

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const fetchDetails = () => {
    setLoading(true)
    fetch(`${API_BASE}/api/mess/mine`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(data.message || 'Failed to load')
        setList(data.details || [])
      })
      .catch((err) => toast.error(err.message || 'Failed to load', { toastId: 'mess-fetch' }))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    if (token) fetchDetails()
  }, [token])

  useEffect(() => {
    if (showMapModal && window.google) {
      const map = new window.google.maps.Map(document.getElementById('map'), {
        center: { lat: 20.5937, lng: 78.9629 }, // India center
        zoom: 5,
      })
      let marker = null
      map.addListener('click', (event) => {
        const lat = event.latLng.lat()
        const lng = event.latLng.lng()
        if (marker) marker.setMap(null)
        marker = new window.google.maps.Marker({
          position: event.latLng,
          map: map,
        })
        const url = `https://www.google.com/maps/@${lat},${lng},15z`
        setForm((prev) => ({ ...prev, messGMap: url }))
        setShowMapModal(false)
      })
    }
  }, [showMapModal])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const uploadToCloudinary = async (file, type) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET)
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    })
    const data = await res.json()
    if (!res.ok || !data.secure_url) throw new Error('Upload failed')
    return data.secure_url
  }

  const handleImageUpload = async (e) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    setUploadingImages(true)
    try {
      const urls = await Promise.all(
        Array.from(files).map(async (file) => {
          const url = await uploadToCloudinary(file, 'image')
          return url
        })
      )
      setForm((prev) => ({ ...prev, messImages: [...prev.messImages, ...urls] }))
      toast.success('Images uploaded successfully')
    } catch (err) {
      toast.error('Image upload failed')
    } finally {
      setUploadingImages(false)
      e.target.value = ''
    }
  }

  const handleCardUpload = async (e) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    setUploadingCards(true)
    try {
      const urls = await Promise.all(
        Array.from(files).map(async (file) => {
          const url = await uploadToCloudinary(file, 'card')
          return url
        })
      )
      setForm((prev) => ({ ...prev, messCards: [...prev.messCards, ...urls] }))
      toast.success('Cards uploaded successfully')
    } catch (err) {
      toast.error('Card upload failed')
    } finally {
      setUploadingCards(false)
      e.target.value = ''
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.messName.trim()) {
      toast.warn('Mess Name is required', { toastId: 'mess-required' })
      return
    }

    setLoading(true)
   
    fetch(`${API_BASE}/api/mess`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...form,
        messName: form.messName.trim(),
        messImage: form.messImages || [], // Update to match backend schema
        messCard: form.messCards || [], // Update to match backend schema
      }),
    })
    
      .then(async (res) => {
        const data = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(data.message || 'Save failed')
        toast.success('Saved!', { toastId: 'mess-save' })
        setForm({
          messName: '',
          messType: 'Veg',
          messContact: '',
          messLocation: '',
          messGMap: '',
          messImages: [],
          messCards: [],
        })
        setList((prev) => [data.detail, ...prev])
      })
      .catch((err) => toast.error(err.message || 'Save failed', { toastId: 'mess-save-err' }))
      .finally(() => setLoading(false))
  }

  const displayName = user?.firstName
    ? `${user.firstName} ${user.lastName || ''}`.trim()
    : user?.email || 'Mess Provider'

  return (
    <div className="mess-layout">
      <div className="floating-shape shape-1" />
      <div className="floating-shape shape-2" />

      <aside className="dash-sidebar glassy">
        <div className="logo">Mess4U</div>
        <nav className="nav-links">
          <button className="nav-link" onClick={() => onNavigate('dashboard')}>Dashboard</button>
          <button className="nav-link active">Mess Details</button>
          <button className="nav-link">Today&apos;s Menu</button>
          <button className="nav-link">Menu History</button>
        </nav>
        <button className="btn-logout" onClick={onLogout}>Logout</button>
      </aside>

      <main className="mess-details-page">
        <header className="mess-header">
          <div>
            <p className="eyebrow">Mess Details</p>
            <h1 className="hero-title">Hi {displayName}, update your mess</h1>
            <p className="subtext">Keep it simple: fill name, type, contact, address, map and images.</p>
          </div>
        </header>

        <section className="mess-grid">
          <form className="mess-form glassy" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label>Mess Name *</label>
                <input value={form.messName} onChange={handleChange('messName')} placeholder="Mess name" />
              </div>
              <div className="field">
                <label>Mess Type</label>
                <select value={form.messType} onChange={handleChange('messType')}>
                  <option value="Veg">Veg</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label>Mess Contact</label>
                <input value={form.messContact} onChange={handleChange('messContact')} placeholder="Phone / contact" />
              </div>
              <div className="field">
                <label>Google Map Link</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input value={form.messGMap} onChange={handleChange('messGMap')} placeholder="Selected map link" style={{ flex: 1 }} />
                  <button type="button" onClick={() => setShowMapModal(true)} className="btn-secondary" style={{ padding: '10px' }}>Select on Map</button>
                </div>
                <small className="hint">Click "Select on Map" to choose location.</small>
              </div>
            </div>

            <div className="field">
              <label>Mess Address</label>
              <textarea value={form.messLocation} onChange={handleChange('messLocation')} placeholder="Full address" />
            </div>

            <div className="form-row">
              <div className="field">
                <label>Mess Images</label>
                <div className="image-list">
                  {form.messImages.map((url, index) => (
                    <img key={index} src={url} alt={`Mess ${index + 1}`} style={{ width: '100px', height: '100px', objectFit: 'cover', margin: '5px' }} />
                  ))}
                </div>
                <button type="button" onClick={() => document.getElementById('image-input').click()} disabled={uploadingImages} className="btn-secondary">
                  {uploadingImages ? 'Uploading...' : 'Add Image'}
                </button>
                <input id="image-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} multiple/>
                <small className="hint">Upload images one by one. We store links in Cloudinary.</small>
              </div>
              <div className="field">
                <label>Mess Cards</label>
                <div className="image-list">
                  {form.messCards.map((url, index) => (
                    <img key={index} src={url} alt={`Card ${index + 1}`} style={{ width: '100px', height: '100px', objectFit: 'cover', margin: '5px' }} />
                  ))}
                </div>
                <button type="button" onClick={() => document.getElementById('card-input').click()} disabled={uploadingCards} className="btn-secondary">
                  {uploadingCards ? 'Uploading...' : 'Add Card'}
                </button>
                <input id="card-input" multiple type="file" accept="image/*" style={{ display: 'none' }} onChange={handleCardUpload} />
                <small className="hint">Upload menu card photos one by one.</small>
              </div>
            </div>

            <button className="btn-primary submit-btn" type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>

          <div className="mess-list glassy">
            <div className="list-header">
              <h3>Change History</h3>
              {loading && <span className="pill">Loading...</span>}
            </div>
            <div className="cards">
              {list.length === 0 && <p className="muted">No mess added yet.</p>}
              {list.map((item) => (
                <div key={item._id} className="mess-card">
                  <div className="card-top">
                    <div>
                      <p className="card-title">{item.messName}</p>
                      <p className="card-sub">ID: {item.messId}</p>
                    </div>
                    <span className="pill">{item.messType}</span>
                  </div>
                  <p className="card-line"><strong>Contact:</strong> {item.messContact || 'N/A'}</p>
                  <p className="card-line"><strong>Address:</strong> {item.messLocation || 'N/A'}</p>
                  <p className="card-line"><strong>Map:</strong> {item.messGMap || 'N/A'}</p>
                  <p className="card-line"><strong>Images:</strong></p>
                  <div className="image-list">
                    {item.messImages?.map((url, index) => (
                      <img key={index} src={url} alt={`Mess Image ${index + 1}`} style={{ width: '100px', height: '100px', objectFit: 'cover', margin: '5px' }} />
                    ))}
                  </div>
                  <p className="card-line"><strong>Cards:</strong></p>
                  <div className="image-list">
                    {item.messCards?.map((url, index) => (
                      <img key={index} src={url} alt={`Mess Card ${index + 1}`} style={{ width: '100px', height: '100px', objectFit: 'cover', margin: '5px' }} />
                    ))}
                  </div>
                  <p className="card-line muted">
                    Saved on {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {showMapModal && (
          <div className="modal-overlay" onClick={() => setShowMapModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Select Location on Map</h3>
              <div id="map" style={{ height: '400px', width: '100%' }}></div>
              <button className="btn-secondary" onClick={() => setShowMapModal(false)}>Close</button>
            </div>
          </div>
        )}
        <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
      </main>
    </div>
  )
}

export default MessDetails

