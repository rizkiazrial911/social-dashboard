import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserAlbums } from '../api/jsonPlaceholder';
import AlbumList from '../components/AlbumList';

export default function UserAlbumsPage() {
  const { userId } = useParams();
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    getUserAlbums(userId).then(res => setAlbums(res.data));
  }, [userId]);

  return (
    <div className="container mt-4">
      <h2>User {userId} Albums</h2>
      <AlbumList albums={albums} />
    </div>
  );
}
