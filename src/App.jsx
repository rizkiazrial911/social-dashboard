import { Link } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">Social Dashboard</Link>
        </div>
      </nav>
      <AppRoutes />
    </>
  );
}
