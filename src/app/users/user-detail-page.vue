<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { useUser } from "@/composables/users/use-users-query";
import { useDeleteUser } from "@/composables/users/use-user-mutations";
import { useModal } from "@/composables/modal/use-modal";

const route = useRoute();
const router = useRouter();
const userId = Number(route.params.id);

const { data: user, isLoading, isError } = useUser(userId);
const deleteUserMutation = useDeleteUser();
const modal = useModal();

const handleDelete = () => {
  if (!user.value) return;
  modal.showConfirm(
    `Are you sure you want to delete "${user.value.name}"? This action cannot be undone.`,
    () => {
      deleteUserMutation.mutate(userId, {
        onSuccess: () => router.push("/users"),
      });
    },
    "Delete User",
  );
};

const fields = [
  { key: "id", label: "ID", icon: "pi-hashtag" },
  { key: "name", label: "Name", icon: "pi-user" },
  { key: "username", label: "Username", icon: "pi-at" },
  { key: "email", label: "Email", icon: "pi-envelope" },
  { key: "phone", label: "Phone", icon: "pi-phone" },
  { key: "website", label: "Website", icon: "pi-globe" },
] as const;
</script>

<template>
  <div class="flex flex-col gap-6 w-full max-w-2xl mx-auto">
    <div>
      <button
        @click="router.push('/users')"
        class="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer mb-3"
      >
        <i class="pi pi-arrow-left text-xs"></i>
        Back to Users
      </button>
      <h1 class="text-xl font-semibold text-gray-900">User Detail</h1>
      <p class="text-sm text-gray-500 mt-0.5">View user information</p>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div v-if="isLoading" class="flex items-center justify-center py-20">
        <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
      </div>
      <div v-else-if="isError || !user" class="flex flex-col items-center gap-2 py-20 text-red-400">
        <i class="pi pi-exclamation-triangle text-3xl"></i>
        <p class="text-sm">User not found</p>
      </div>
      <template v-else>
        <div class="px-6 py-5 border-b border-gray-100 flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <span class="text-base font-bold text-blue-700">
              {{ user.name.split(' ').map(n => n[0]).join('').slice(0, 2) }}
            </span>
          </div>
          <div>
            <p class="text-base font-semibold text-gray-900">{{ user.name }}</p>
            <p class="text-sm text-gray-500">@{{ user.username }}</p>
          </div>
        </div>

        <div class="p-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div
              v-for="field in fields"
              :key="field.key"
              class="flex items-start gap-3"
            >
              <div class="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                <i :class="['pi text-xs text-gray-500', field.icon]"></i>
              </div>
              <div class="min-w-0">
                <p class="text-xs font-medium text-gray-400 uppercase tracking-wide">{{ field.label }}</p>
                <p class="text-sm text-gray-900 mt-0.5 truncate">{{ user[field.key] }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2.5 px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
          <RouterLink
            :to="`/users/${user.id}/edit`"
            class="h-9 px-4 inline-flex items-center gap-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <i class="pi pi-pencil text-xs"></i>
            Edit
          </RouterLink>
          <button
            type="button"
            @click="handleDelete"
            class="h-9 px-4 inline-flex items-center gap-2 text-sm font-medium text-red-700 bg-white border border-gray-200 rounded-lg hover:bg-red-50 hover:border-red-200 transition-colors cursor-pointer"
          >
            <i class="pi pi-trash text-xs"></i>
            Delete
          </button>
        </div>
      </template>
    </div>
  </div>
</template>
