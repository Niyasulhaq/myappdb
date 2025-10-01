import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getToken, removeToken } from '../utils/auth';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const [user, setUser] = useState(null);
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  const token = getToken();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = getToken();
        if (!token) {
          navigate('/');
          return;
        }
        const res = await axios.get('http://localhost:5000/api/user', {
          headers: { 'x-auth-token': token }
        });
        setUser(res.data);
      } catch (err) {
        removeToken();
        navigate('/');
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    removeToken();
    navigate('/');
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const token = getToken();
      const res = await axios.post('http://localhost:5000/api/user/upload', formData, {
        headers: {
          'x-auth-token': token,
          'Content-Type': 'multipart/form-data'
        }
      });
      setImage(res.data.imageUrl);
      setUser(prev => ({ ...prev, image_url: res.data.imageUrl }));
    } catch (err) {
      alert('Upload failed');
    }
    setUploading(false);
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h2>Welcome, {user.username}</h2>
      <p>Email: {user.email}</p>
      <div>
        <img
          src={image || user.image_url || 'https://via.placeholder.com/150'}
          alt="User"
          style={{ width: 150, height: 150, objectFit: 'cover', borderRadius: '50%' }}
        />
      </div>
      <div style={{ marginTop: 10 }}>
        <input type="file" onChange={handleImageChange} disabled={uploading} />
      </div>
      <button onClick={handleLogout} style={{ marginTop: 20 }}>Logout</button>
    </div>
  );
};

export default Home;