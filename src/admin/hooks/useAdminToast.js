import { useContext } from 'react';
import { AdminToastContext } from '../context/AdminToastContext';

export function useAdminToast() {
  return useContext(AdminToastContext);
}
