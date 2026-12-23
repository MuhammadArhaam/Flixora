import { AuthProvider } from './context/AuthContext';
import { ListProvider } from './context/ListContext';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <AuthProvider>
      <ListProvider>
        <div className="app-shell">
          <AppRoutes />
        </div>
      </ListProvider>
    </AuthProvider>
  );
}

export default App;
