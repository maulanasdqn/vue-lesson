<script setup lang="ts">
import { useModalHandlers } from "@/composables/modal/use-modal-handlers";

const { handleBackdropClick, modalStore } = useModalHandlers();
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modalStore.isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
        @click="handleBackdropClick"
      >
        <Transition
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition-all duration-150 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-95"
        >
          <div
            v-if="modalStore.isOpen"
            :class="[
              'bg-white rounded-2xl shadow-2xl w-full',
              modalStore.modalSize,
            ]"
            @click.stop
          >
            <div
              v-if="modalStore.options.title || modalStore.options.showCloseButton"
              class="flex items-center justify-between px-6 py-4"
            >
              <h3 class="text-base font-semibold text-gray-900">
                {{ modalStore.options.title }}
              </h3>
              <button
                v-if="modalStore.options.showCloseButton"
                type="button"
                @click="modalStore.close"
                class="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                :disabled="modalStore.options.closable === false"
              >
                <i class="pi pi-times text-sm"></i>
              </button>
            </div>

            <div class="px-6 pb-6">
              <component
                v-if="modalStore.options.component"
                :is="modalStore.options.component"
                v-bind="modalStore.options.props || {}"
                @close="modalStore.close"
                @confirm="modalStore.confirm"
                @cancel="modalStore.cancel"
              />

              <p v-else-if="modalStore.options.message" class="text-sm text-gray-600 leading-relaxed">
                {{ modalStore.options.message }}
              </p>
            </div>

            <div
              v-if="!modalStore.options.component"
              class="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl"
            >
              <button
                v-if="modalStore.options.showCancel !== false"
                type="button"
                @click="modalStore.cancel"
                class="h-9 px-4 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                {{ modalStore.options.cancelText || "Cancel" }}
              </button>
              <button
                type="button"
                @click="modalStore.confirm"
                class="h-9 px-4 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                {{ modalStore.options.confirmText || "Confirm" }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
