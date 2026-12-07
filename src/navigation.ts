import { createContext } from 'react';
import type { Settings } from './storage';

export const AppRouteContext = createContext<{
  settings: Settings;
  onRemove: (id: number) => void;
  onChange: (patch: Partial<Settings>) => void;
  onRestart: () => void;
} | null>(null);
