import { useState } from 'react';
import DashboardPage from './pages/Dashboard/DashboardPage';
import Profile from './pages/Profile/Profile';
import OfferRequests from './pages/offer requests/OfferRequests';
import CompanySettings from './pages/company settings/CompanySettings';
import ChangePassword from './pages/change password/ChangePassword';

function App() {
  const [page, setPage] = useState('dashboard');
  const [profileState, setProfileState] = useState({ developerList: [], currentIndex: 0, navKey: 0 });
  const [pendingOffers, setPendingOffers] = useState([]);

  const handleNavigate = (pageName, extras) => {
    if (pageName === 'profile' && extras) {
      setProfileState((prev) => ({ ...extras, navKey: prev.navKey + 1 }));
    }
    setPage(pageName);
  };

  const handleSendOffer = (offer) => {
    setPendingOffers((prev) => [offer, ...prev]);
  };

  if (page === 'requests')        return <OfferRequests onNavigate={handleNavigate} pendingOffers={pendingOffers} />;
  if (page === 'settings')        return <CompanySettings onNavigate={handleNavigate} />;
  if (page === 'change-password') return <ChangePassword onNavigate={handleNavigate} />;
  if (page === 'profile')         return <Profile key={profileState.navKey} onNavigate={handleNavigate} profileState={profileState} onSendOffer={handleSendOffer} />;
  return <DashboardPage onNavigate={handleNavigate} />;
}

export default App;
