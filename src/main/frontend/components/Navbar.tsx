// Navbar.tsx
import React from 'react';
import { Menu, Bell, Search, User } from 'lucide-react';

interface NavbarProps {
  sidebarCollapsed: boolean;
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ sidebarCollapsed, onMenuClick }) => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm fixed-top"
      style={{
        left: sidebarCollapsed ? '64px' : '192px',
        right: '0',
        zIndex: 1040,
        transition: 'left 0.3s ease'
      }}
    >
      <div className="container-fluid px-4">
        <div className="d-flex justify-content-between align-items-center w-100">
          <div className="d-flex align-items-center">
            <button
              onClick={onMenuClick}
              className="btn btn-link d-lg-none p-2 me-3"
            >
              <Menu size={20} />
            </button>
            <h1 className="h4 mb-0 fw-semibold text-dark">
              Tableau de bord IoT
            </h1>
          </div>

          <div className="d-flex align-items-center">
            {/* Search */}
            <div className="position-relative d-none d-md-block me-3">
              <Search size={16} className="position-absolute text-muted" style={{left: '12px', top: '50%', transform: 'translateY(-50%)'}} />
              <input
                type="text"
                placeholder="Rechercher..."
                className="form-control ps-5"
                style={{paddingLeft: '2.5rem'}}
              />
            </div>

            {/* Notifications */}
            <button className="btn btn-link position-relative p-2 me-2">
              <Bell size={20} className="text-muted" />
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{width: '8px', height: '8px', padding: '0'}}
              >
              </span>
            </button>

            {/* Profile */}
            <button className="btn btn-link d-flex align-items-center p-2">
              <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-2" style={{width: '32px', height: '32px'}}>
                <User size={16} className="text-white" />
              </div>
              <span className="d-none d-md-block small fw-medium text-dark">
                Admin
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;