<script setup lang="ts">
import { useModalHandlers } from '@/composables/modal/useModalHandlers';

const { handleBackdropClick, modalStore } = useModalHandlers();
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modalStore.isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/40"
        @click="handleBackdropClick"
      >
        <Transition
          enter-active-class="transition-all duration-300"
          enter-from-class="opacity-0 scale-95 translate-y-4"
          enter-to-class="opacity-100 scale-100 translate-y-0"
          leave-active-class="transition-all duration-300"
          leave-from-class="opacity-100 scale-100 translate-y-0"
          leave-to-class="opacity-0 scale-95 translate-y-4"
        >
          <div
            v-if="modalStore.isOpen"
            :class="[
              'bg-white rounded-lg shadow-xl w-full',
              modalStore.modalSize,
            ]"
            @click.stop
          >
            <div
              v-if="modalStore.options.title || modalStore.options.showCloseButton"
              class="flex items-center justify-between px-6 py-4 border-b border-gray-200"
            >
              <h3 class="text-lg font-semibold text-gray-900">
                {{ modalStore.options.title }}
              </h3>
              <button
                v-if="modalStore.options.showCloseButton"
                type="button"
                @click="modalStore.close"
                class="text-gray-400 hover:text-gray-600 transition-colors"
                :disabled="modalStore.options.closable === false"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div class="px-6 py-4">
              <component
                v-if="modalStore.options.component"
                :is="modalStore.options.component"
                v-bind="modalStore.options.props || {}"
                @close="modalStore.close"
                @confirm="modalStore.confirm"
                @cancel="modalStore.cancel"
              />

              <p v-else-if="modalStore.options.message" class="text-gray-700">
                {{ modalStore.options.message }}
              </p>
            </div>

            <div
              v-if="!modalStore.options.component || modalStore.options.showCancel !== false"
              class="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50"
            >
              <button
                v-if="modalStore.options.showCancel !== false"
                type="button"
                @click="modalStore.cancel"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {{ modalStore.options.cancelText || 'Cancel' }}
              </button>
              <button
                type="button"
                @click="modalStore.confirm"
                class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {{ modalStore.options.confirmText || 'Confirm' }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
