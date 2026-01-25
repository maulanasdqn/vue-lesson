import { watch, onUnmounted } from 'vue';
import { useModalStore } from '@/stores/modal/modal.store';

export const useModalHandlers = () => {
  const modalStore = useModalStore();

  const handleBackdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget && modalStore.options.closable !== false) {
      modalStore.close();
    }
  };

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && modalStore.isOpen && modalStore.options.closable !== false) {
      modalStore.close();
    }
  };

  watch(
    () => modalStore.isOpen,
    (isOpen) => {
      if (isOpen) {
        window.addEventListener('keydown', handleEscape);
      } else {
        window.removeEventListener('keydown', handleEscape);
      }
    },
    { immediate: true }
  );

  onUnmounted(() => {
    window.removeEventListener('keydown', handleEscape);
  });

  return {
    handleBackdropClick,
    modalStore,
  };
};
