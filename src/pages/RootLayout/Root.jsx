import React, { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Outlet, useLocation, useNavigate, useNavigation } from 'react-router';
import Navbar from '../../shared components/Navbar';
import useAuth from '../../Custom Hooks/useAuth';
import Footer from '../Footer/Footer';

const Root = () => {
  const location = useLocation();
  const toastMessage = location?.state?.message;
  const errorMessage = location?.state?.errorMessage;
  const navigate = useNavigate();
  const { observerLoading, loading } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    if (toastMessage) toast(toastMessage);
    if (errorMessage) toast(errorMessage);
    navigate(location.pathname, { replace: true, state: {} });
  }, [toastMessage]);

  if (observerLoading) {
    return (
      <div className="h-screen w-full flex justify-center items-center">
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar always at top */}
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>

      {/* Main content area — grows to fill available space */}
      <main className="flex-grow">
        {navigation.state === 'loading' || loading ? (
          <div className="h-[60vh] w-full flex items-center justify-center">
            <span className="loading loading-spinner text-error"></span>
          </div>
        ) : (
          <Outlet />
        )}
      </main>

      {/* Footer always stays at bottom */}
      <Footer />

      <ToastContainer />
    </div>
  );
};

export default Root;
