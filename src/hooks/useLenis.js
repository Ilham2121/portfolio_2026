import { useContext } from 'react';
import { LenisContext } from '../context/lenisContextObject';

export function useLenis() {
  const ctx = useContext(LenisContext);
  if (!ctx) throw new Error('useLenis must be used within LenisProvider');
  return ctx;
}
