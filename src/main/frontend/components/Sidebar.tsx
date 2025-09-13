// Sidebar.tsx
import React from 'react';
import {
  Home,
  BarChart3,
  Package,
  Users,
  FileText,
  Settings,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const menuItems = [
    { id: 'home', label: 'Accueil', icon: Home, active: true },
    { id: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
    { id: 'products', label: 'Produits', icon: Package },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'reports', label: 'Rapports', icon: FileText },
  ];

  return (
    <div 
      className="bg-dark text-white position-fixed top-0 start-0 h-100 d-flex flex-column"
      style={{
        width: isCollapsed ? '64px' : '192px',
        transition: 'width 0.3s ease',
        zIndex: 1050
      }}
    >
      {/* Header */}
      <div className="p-3 border-bottom border-secondary">
        <div className="d-flex align-items-center justify-content-between">
          {!isCollapsed && (
            <span className="h5 fw-semibold mb-0">Dashboard</span>
          )}
          <button
            onClick={onToggle}
            className="btn btn-link text-white p-1"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-fill p-3">
        <ul className="list-unstyled mb-0">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.id} className="mb-2">
                <a
                  href="#"
                  className={`d-flex align-items-center p-2 rounded text-decoration-none ${
                    item.active ? 'bg-primary text-white' : 'text-light'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                  style={{transition: 'background-color 0.2s ease'}}
                >
                  <IconComponent size={20} className="flex-shrink-0" />
                  {!isCollapsed && (
                    <span className="ms-3 small">{item.label}</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Section */}
      <div className="p-3 border-top border-secondary">
        <div className="d-flex align-items-center">
          <div className="bg-secondary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{width: '32px', height: '32px'}}>
            <User size={16} />
          </div>
          {!isCollapsed && (
            <div className="flex-fill ms-3 overflow-hidden">
              <p className="small fw-medium mb-0 text-truncate">Utilisateur</p>
              <p className="text-muted small mb-0 text-truncate">admin@example.com</p>
            </div>
          )}
          {!isCollapsed && (
            <Settings size={16} className="text-muted ms-2" style={{cursor: 'pointer'}} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
