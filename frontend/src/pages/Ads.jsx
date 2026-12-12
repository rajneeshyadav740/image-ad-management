
import { useEffect, useRef, useState } from 'react';
import API_URL from '../api';

function Ads() {
  const [ads, setAds] = useState([]);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchAds();
  }, []);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const fetchAds = async () => {
    try {
      const response = await fetch(`${API_URL}/api/ads`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load advertisements');
      }

      setAds(data.advertisements);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select an image first');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    try {
      setLoading(true);
      setMessage('');

      const response = await fetch(`${API_URL}/api/ads/upload`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Upload failed');
      }

      setMessage('Advertisement uploaded successfully!');
      setFile(null);
      setPreview('');

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      await fetchAds();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAd = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this advertisement?'
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await fetch(`${API_URL}/api/ads/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed');
      }

      setAds((previousAds) =>
        previousAds.filter((ad) => ad._id !== id)
      );

      alert('Advertisement deleted successfully!');

    } catch (error) {
      alert(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <h2>Advertisement Management</h2>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
      />

      {preview && (
        <div>
          <h3>Image Preview</h3>
          <img src={preview} alt="Advertisement preview" width="200" />
        </div>
      )}

      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Uploading...' : 'Upload Advertisement'}
      </button>

      <p>{message}</p>

      <h3>All Advertisements</h3>

      {ads.length === 0 ? (
        <p>No advertisements uploaded yet.</p>
      ) : (
        <div className="gallery-grid">
          {ads.map((ad) => (
            <div className="image-card" key={ad._id}>
              <img src={ad.imageUrl} alt="Advertisement" />
              <button
                onClick={() => handleDeleteAd(ad._id)}
                disabled={deletingId !== null}
              >
                {deletingId === ad._id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Ads;
