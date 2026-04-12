import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { AppAuthProvider } from '@/lib/AppAuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Officers from './pages/Officers';
import Recruitment from './pages/Recruitment';
import Dashboard from './pages/Dashboard';
import Library from './pages/Library';
import Academy from './pages/Academy';
import Admin from './pages/Admin';
import Acesso from './pages/Acesso';

const AuthenticatedApp = () => {
  return (
    <Routes>
      <Route path="/acesso" element={<Acesso />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/officers" element={<Officers />} />
        <Route path="/recruitment" element={<Recruitment />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/library" element={<Library />} />
        <Route path="/academy" element={<Academy />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};

function App() {

  return (
    <AuthProvider>
      <AppAuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AppAuthProvider>
    </AuthProvider>
  );
}

export default App