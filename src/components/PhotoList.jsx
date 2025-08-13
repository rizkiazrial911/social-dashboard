import { Link } from 'react-router-dom';

export default function PhotoList({ photos }) {
  return (
    <div className="row">
      {photos.map(photo => (
        <div className="col-3 mb-3" key={photo.id}>
          <div className="card">
            <img src={photo.thumbnailUrl} className="card-img-top" alt={photo.title} />
            <div className="card-body">
              <Link to={`/photos/${photo.id}`} className="btn btn-sm btn-outline-primary">Detail</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
