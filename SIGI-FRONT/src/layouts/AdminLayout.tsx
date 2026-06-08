import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/common/components/sistema/Sidebar";
import { Topbar } from "@/common/components/sistema/Topbar";
import { themeTokens } from "@/common/components/sistema/theme";
import { administrativoNavigation } from "../Navigation/AdministrativoNavigation";
import { AUTH_TOKEN_STORAGE_KEY } from "../core/constants/auth.storage";

export const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  const sidebarWidth = collapsed 
    ? themeTokens.layout.sidebar.collapsed 
    : themeTokens.layout.sidebar.expanded;

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        navigation={administrativoNavigation} 
        title="Panel Administrativo"
      />
      
      <Topbar
        sidebarWidth={sidebarWidth}
        userName="Sandro"
        userRole="Administrativo"
        avatarUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
        onLogout={() => {
          localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
          window.location.href = '/login';
        }}
      />
      
      <main
        className="pt-20 transition-all duration-300"
        style={{
          marginLeft: `${sidebarWidth}px`,
          width: `calc(100% - ${sidebarWidth}px)`,
        }}
      >
        <div className="p-6">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
};

