import React from 'react';
import compteur from '../assets/compteur.avif';

interface CounterProps {
  counter: {
    id: number;
    value: number;
    isActive: boolean;
  };
  onClick: () => void;
}

const Counter: React.FC<CounterProps> = ({ counter, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        position-relative p-2 rounded border cursor-pointer transition-all
        ${counter.isActive
          ? 'bg-light border-success shadow-sm'
          : 'bg-light border-secondary'
        }
      `}
      style={{
        transition: 'transform 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div className="d-flex flex-column align-items-center">
       <img
         src={compteur}
         alt="Activity"
         style={{
           width: '22px',
           height: '20px',
           filter: counter.isActive ? 'none' : 'grayscale(100%) opacity(0.5)',
         }}
       />

      </div>

   {counter.isActive && (
     <div
       className="position-absolute bg-success rounded-circle"
       style={{
         top: '0',
         right: '0',
         width: '8px',
         height: '8px',
         transform: 'translate(4px, -4px)',
         animation: 'blink 1s infinite' // CLIGNOTEMENT
       }}
        >
          <div
            className="bg-success rounded-circle position-absolute"
            style={{
              width: '8px',
              height: '8px',
              animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite'
            }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default Counter;