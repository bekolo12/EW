export interface Entry {
  id: number;
  province: string;
  ring: string;
  fdt: string;
  activity: string;
  boq: number | string;
  completed: number | string;
  remaining: number | string;
  date: string;
  plan: number | string;
  actual: number | string;
}

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}
