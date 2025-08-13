import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPhoto } from '../api/jsonPlaceholder';

export default function PhotoDetailPage() {
  const { photoId } = useParams();
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    getPhoto(photoId).then(res => setPhoto(res.data));
  }, [photoId]);

  if (!photo) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h2>{photo.title}</h2>
      <img src={photo.url} alt={photo.title} className="img-fluid" />
    </div>
  );
}
