import { useModalStore } from '@/stores/modal/modal.store';

export const useModal = () => {
  const modalStore = useModalStore();

  return {
    open: modalStore.open,
    close: modalStore.close,
    confirm: modalStore.confirm,
    cancel: modalStore.cancel,
    showAlert: modalStore.showAlert,
    showConfirm: modalStore.showConfirm,
    showCustom: modalStore.showCustom,
    isOpen: modalStore.isOpen,
  };
};
