import { Link } from 'react-router-dom';

export default function AlbumList({ albums }) {
  return (
    <ul className="list-group">
      {albums.map(album => (
        <li key={album.id} className="list-group-item">
          {album.title}
          <Link to={`/albums/${album.id}/photos`} className="btn btn-sm btn-info ms-2">Photos</Link>
        </li>
      ))}
    </ul>
  );
}
