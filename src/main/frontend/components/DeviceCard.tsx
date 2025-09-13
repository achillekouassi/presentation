import React from 'react';
import { Wifi, WifiOff, Server, Cpu } from 'lucide-react';
import Counter from './Counter';
import { Banc, Raspberry, DCU } from '../types';

interface DeviceCardProps {
  banc: Banc;
  raspberry?: Raspberry;
  dcu?: DCU;
  onCounterClick: (bancId: number, counterId: number) => void;
}

const DeviceCard: React.FC<DeviceCardProps> = ({ banc, onCounterClick }) => {
  return (
    <div className="card shadow-sm border h-100" style={{transition: 'box-shadow 0.2s ease'}}>
      <div className="card-body p-2">
        {/* Header with device info */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center">
            <div className="p-2 rounded bg-success bg-opacity-10 me-2">
              <Cpu size={20} className="text-success" />
            </div>
            <div>
              <h6 className="card-title mb-0 fw-medium text-dark small">{banc.name}</h6>
            </div>
          </div>

          <div className="d-flex align-items-center">
            <div className="p-1 rounded bg-primary bg-opacity-10 me-2">
              <Server size={14} className="text-primary" />
            </div>
            <div
              className={`rounded-circle ${banc.isOnline ? 'bg-success' : 'bg-danger'}`}
              style={{width: '8px', height: '8px'}}
            ></div>
          </div>
        </div>

        {/* Counters Grid */}
        <div className="row g-1">
          {banc.counters.map((counter) => (
            <div key={counter.id} className="col-4">
              <Counter
                counter={counter}
                onClick={() => onCounterClick(banc.id, counter.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeviceCard;