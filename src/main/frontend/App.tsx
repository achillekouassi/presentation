import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DeviceCard from './components/DeviceCard';
import { useDeviceData } from './hooks/useDeviceData';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { bancs, raspberries, dcus, toggleCounter } = useDeviceData();

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  return (
    <div className="min-vh-100 bg-light">
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      <Navbar sidebarCollapsed={sidebarCollapsed} onMenuClick={toggleSidebar} />

      <main
        style={{
          marginLeft: sidebarCollapsed ? '64px' : '192px',
          paddingTop: '80px',
          transition: 'margin-left 0.3s ease'
        }}
      >
        <div className="p-4">
          <h2 className="h3 fw-bold text-dark mb-2">Monitoring des Bancs</h2>
          <p className="text-muted">
            {bancs.length} bancs connectés • {bancs.filter(b => b.isOnline).length} en ligne
          </p>

          <div className="row g-4">
            {bancs.map(banc => {
              const raspberry = raspberries.find(r => r.id === banc.raspberryId);
              const dcu = dcus.find(d => d.id === banc.dcuId);
              return (
                <div key={banc.id} className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                  <DeviceCard
                    banc={banc}
                    raspberry={raspberry}
                    dcu={dcu}
                    onCounterClick={toggleCounter}
                  />
                </div>
              );
            })}
          </div>

        </div>
      </main>
    </div>
  );
}

// LIGNE IMPORTANTE : Export par défaut manquant
export default App;