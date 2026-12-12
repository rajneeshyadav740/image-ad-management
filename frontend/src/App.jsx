
import { useEffect, useState } from 'react';
import ImageUpload from './pages/ImageUpload';
import Ads from './pages/Ads';
import API_URL from './api';
import './App.css';

function App() {
  const [page, setPage] = useState('home');
  const [images, setImages] = useState([]);

  const fetchImages = async () => {
    try {
      const response = await fetch(`${API_URL}/api/images`);
      const data = await response.json();
      setImages(data.images);
    } catch (error) {
      console.error('Images fetch error:', error);
    }
  };

  useEffect(() => {
    if (page === 'home') {
      fetchImages();
    }
  }, [page]); 

  
const handleDeleteImage = async (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this image?'
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(`${API_URL}/api/images/${id}`, {
      method: 'DELETE'
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Delete failed');
    }

    alert('Image deleted successfully!');
    fetchImages();

  } catch (error) {
    alert(error.message);
  }
};



  return (
    <div>
      <h1>Image & Advertisement Management</h1>

      <nav>
        <button onClick={() => setPage('home')}>Home</button>
        <button onClick={() => setPage('upload')}>Upload Image</button>
        <button onClick={() => setPage('ads')}>Advertisements</button>
      </nav>

      {page === 'home' && (
        <>
          <h2>Image Gallery</h2>
          {images.length === 0 ? (
            <p>No images uploaded yet.</p>
          ) : (
            
            
<div className="gallery-grid">
  {images.map((image) => (
    <div className="image-card" key={image._id}>
      <img src={image.imageUrl} alt="Gallery" />
      <button onClick={() => handleDeleteImage(image._id)}>
        Delete
      </button>
    </div>
  ))}
</div>


          )}
        </>
      )}

      {page === 'upload' && <ImageUpload />}
      {page === 'ads' && <Ads />}
    </div>
  );
}

export default App;
