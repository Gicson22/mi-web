export type ToastType = 'success' | 'info' | 'warning' | 'error';

export interface ToastMessage {
  id: number;
  title: string;
  message: string;
  type: ToastType;
}