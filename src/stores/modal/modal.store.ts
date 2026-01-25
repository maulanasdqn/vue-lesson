import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface ModalOptions {
  title?: string;
  message?: string;
  component?: any;
  props?: Record<string, any>;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closable?: boolean;
  showCloseButton?: boolean;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
}

export const useModalStore = defineStore('modal', () => {
  const isOpen = ref(false);
  const options = ref<ModalOptions>({
    title: '',
    message: '',
    size: 'md',
    closable: true,
    showCloseButton: true,
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    showCancel: true,
  });

  const modalSize = computed(() => {
    const sizeMap = {
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
      xl: 'max-w-xl',
      full: 'max-w-full',
    };
    return sizeMap[options.value.size || 'md'];
  });

  const open = (modalOptions: ModalOptions) => {
    options.value = {
      ...options.value,
      ...modalOptions,
    };
    isOpen.value = true;
  };

  const close = () => {
    if (options.value.closable !== false) {
      isOpen.value = false;
      setTimeout(() => {
        options.value = {
          title: '',
          message: '',
          size: 'md',
          closable: true,
          showCloseButton: true,
          confirmText: 'Confirm',
          cancelText: 'Cancel',
          showCancel: true,
        };
      }, 300);
    }
  };

  const confirm = async () => {
    if (options.value.onConfirm) {
      await options.value.onConfirm();
    }
    close();
  };

  const cancel = () => {
    if (options.value.onCancel) {
      options.value.onCancel();
    }
    close();
  };

  const showAlert = (message: string, title = 'Alert') => {
    open({
      title,
      message,
      showCancel: false,
      confirmText: 'OK',
    });
  };

  const showConfirm = (
    message: string,
    onConfirm: () => void | Promise<void>,
    title = 'Confirm'
  ) => {
    open({
      title,
      message,
      onConfirm,
      showCancel: true,
    });
  };

  const showCustom = (
    component: any,
    props?: Record<string, any>,
    options?: Partial<ModalOptions>
  ) => {
    open({
      component,
      props,
      ...options,
    });
  };

  return {
    isOpen,
    options,
    modalSize,
    open,
    close,
    confirm,
    cancel,
    showAlert,
    showConfirm,
    showCustom,
  };
});
