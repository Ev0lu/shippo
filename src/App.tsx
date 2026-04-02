import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { CircularProgress, Box } from '@mui/material';

import { Layout } from '@/widgets/Layout';
import { AuthGuard } from '@/features/auth';
import { LoadingSpinner } from '@/shared/ui/LoadingSpinner';

// Lazy imports for pages
const Home = lazy(() => import('@/pages/Home/Home'));
const Login = lazy(() => import('@/pages/Login/Login'));
const Register = lazy(() => import('@/pages/Register/Register'));
const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'));
const DeliveryCalculator = lazy(() => import('@/pages/DeliveryCalculator/DeliveryCalculator'));
const BulkShipping = lazy(() => import('@/pages/BulkShipping/BulkShipping'));
const Automation = lazy(() => import('@/pages/Automation/Automation'));
const Statistics = lazy(() => import('@/pages/Statistics/Statistics'));
const Products = lazy(() => import('@/pages/Products/Products'));
const Orders = lazy(() => import('@/pages/Orders/Orders'));
const Profile = lazy(() => import('@/pages/Profile/Profile'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes with Layout */}
        <Route element={<AuthGuard><Layout /></AuthGuard>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/calculator" element={<DeliveryCalculator />} />
          <Route path="/bulk-shipping" element={<BulkShipping />} />
          <Route path="/automation" element={<Automation />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
