export interface Counter {
  id: number;
  value: number;
  isActive: boolean;
}

export interface Banc {
  id: number;
  name: string;
  type: 'banc';
  counters: Counter[];
  isOnline: boolean;
  raspberryId?: number;
  dcuId?: number;
}

export interface Raspberry {
  id: number;
  name: string;
  type: 'raspberry';
  isOnline: boolean;
}

export interface DCU {
  id: number;
  name: string;
  type: 'dcu';
  isOnline: boolean;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href: string;
}