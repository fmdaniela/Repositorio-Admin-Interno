import React from 'react';
import { Outlet } from 'react-router-dom';

export const LandingLayout: React.FC = () => {
  return (
    <div className="min-h-screen w-full">
      <Outlet />
    </div>
  );
};
