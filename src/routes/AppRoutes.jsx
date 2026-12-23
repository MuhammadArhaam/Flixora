import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import Navbar from '../components/Navbar';
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import CreateProfile from '../pages/CreateProfile';
import Browse from '../pages/Browse';
import Search from '../pages/Search';
import MovieDetail from '../pages/MovieDetail';
import MyList from '../pages/MyList';
import JsBasics from '../pages/JsBasics';
import NotFound from '../pages/NotFound';
import AccountLayout from '../pages/Account/AccountLayout';
import AccountProfile from '../pages/Account/Profile';
import AccountPlan from '../pages/Account/Plan';
import AccountSettings from '../pages/Account/Settings';
import Footer from '../components/Footer';

export default function AppRoutes() {
  return (
    <>
      <Navbar />
      <div id="app-routes">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/js-basics" element={<JsBasics />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile/new" element={<CreateProfile />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/search" element={<Search />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/my-list" element={<MyList />} />
            <Route path="/account" element={<AccountLayout />}>
              <Route index element={<AccountProfile />} />
              <Route path="profile" element={<AccountProfile />} />
              <Route path="plan" element={<AccountPlan />} />
              <Route path="settings" element={<AccountSettings />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}
