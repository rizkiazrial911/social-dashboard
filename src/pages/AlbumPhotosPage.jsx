import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAlbumPhotos } from '../api/jsonPlaceholder';
import PhotoList from '../components/PhotoList';

export default function AlbumPhotosPage() {
  const { albumId } = useParams();
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    getAlbumPhotos(albumId).then(res => setPhotos(res.data));
  }, [albumId]);

  return (
    <div className="container mt-4">
      <h2>Album {albumId} Photos</h2>
      <PhotoList photos={photos} />
    </div>
  );
}
