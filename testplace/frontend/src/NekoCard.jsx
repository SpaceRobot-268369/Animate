import React, { useEffect, useState } from 'react';
import './NekoCard.css';

export default function NekoCard() {
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    fetch('https://nekos.best/api/v2/neko')
      .then((res) => res.json())
      .then((data) => {
        if (data.results && data.results[0]) {
          setImageUrl(data.results[0].url);
        }
      })
      .catch((err) => console.error('Failed to fetch neko:', err));
  }, []);

  return (
    <div className="neko-card">
      {imageUrl ? (
        <img src={imageUrl} alt="Random Neko" />
      ) : (
        <p>Loading neko...</p>
      )}
    </div>
  );
}
