import { useState, useEffect } from 'react';
import { Banc, Raspberry, DCU } from '../types';

const generateCounters = (bancId: number) => {
  return Array.from({ length: 9 }, (_, index) => ({
    id: index + 1,
    value: Math.floor(Math.random() * 999) + 1,
    isActive: Math.random() > 0.4, // 60% chance d'être actif
  }));
};

const generateDevices = () => {
  const bancs: Banc[] = [];
  const raspberries: Raspberry[] = [];
  const dcus: DCU[] = [];

  // Créer 1 DCU
  dcus.push({
    id: 1,
    name: 'DCU-001',
    type: 'dcu',
    isOnline: true,
  });

  // Créer 1 Raspberry Pi
  raspberries.push({
    id: 1,
    name: 'RPi-001',
    type: 'raspberry',
    isOnline: true,
  });

  // Créer plusieurs bancs (7 bancs)
  for (let i = 1; i <= 7; i++) {
    bancs.push({
      id: i,
      name: `Banc ${String(i).padStart(3, '0')}`,
      type: 'banc',
      counters: generateCounters(i),
      isOnline: Math.random() > 0.2, // 80% chance d'être en ligne
      raspberryId: 1, // Tous connectés au même Raspberry pour l'instant
      dcuId: 1, // Tous connectés au même DCU pour l'instant
    });
  }

  return { bancs, raspberries, dcus };
};

export const useDeviceData = () => {
  const [bancs, setBancs] = useState<Banc[]>([]);
  const [raspberries, setRaspberries] = useState<Raspberry[]>([]);
  const [dcus, setDcus] = useState<DCU[]>([]);

  useEffect(() => {
    const { bancs: initialBancs, raspberries: initialRaspberries, dcus: initialDcus } = generateDevices();
    setBancs(initialBancs);
    setRaspberries(initialRaspberries);
    setDcus(initialDcus);

    // Simuler des mises à jour de données toutes les 5 secondes
    const interval = setInterval(() => {
      setBancs(currentBancs =>
        currentBancs.map(banc => ({
          ...banc,
          counters: banc.counters.map(counter => ({
            ...counter,
            value: counter.isActive
              ? Math.floor(Math.random() * 999) + 1
              : counter.value,
          })),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const toggleCounter = (bancId: number, counterId: number) => {
    setBancs(currentBancs =>
      currentBancs.map(banc =>
        banc.id === bancId
          ? {
              ...banc,
              counters: banc.counters.map(counter =>
                counter.id === counterId
                  ? { ...counter, isActive: !counter.isActive }
                  : counter
              ),
            }
          : banc
      )
    );
  };

  return { bancs, raspberries, dcus, toggleCounter };
};