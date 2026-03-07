<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import UserForm from "@/components/user-form.vue";
import { useUser } from "@/composables/users/use-users-query";
import { useUpdateUser } from "@/composables/users/use-user-mutations";

const route = useRoute();
const router = useRouter();
const userId = Number(route.params.id);

const { data: user, isLoading, isError } = useUser(userId);
const updateUserMutation = useUpdateUser();

const handleSubmit = (data: { name: string; username: string; email: string }) => {
  updateUserMutation.mutate(
    { id: userId, data },
    {
      onSuccess: () => {
        router.push("/users");
      },
    },
  );
};

const handleCancel = () => {
  router.push("/users");
};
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
      <h1 class="text-xl font-semibold text-gray-900">Edit User</h1>
      <p class="text-sm text-gray-500 mt-0.5">Update user information</p>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div v-if="isLoading" class="flex items-center justify-center py-12">
        <i class="pi pi-spin pi-spinner text-2xl text-gray-400"></i>
      </div>
      <div v-else-if="isError" class="flex flex-col items-center gap-2 py-12 text-red-400">
        <i class="pi pi-exclamation-triangle text-3xl"></i>
        <p class="text-sm">User not found</p>
      </div>
      <UserForm v-else-if="user" :user="user" @submit="handleSubmit" @close="handleCancel" />
    </div>
  </div>
</template>
