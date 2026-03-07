<script setup lang="ts">
import { useRouter } from "vue-router";
import UserForm from "@/components/user-form.vue";
import { useCreateUser } from "@/composables/users/use-user-mutations";

const router = useRouter();
const createUserMutation = useCreateUser();

const handleSubmit = (data: { name: string; username: string; email: string }) => {
  createUserMutation.mutate(data, {
    onSuccess: () => {
      router.push("/users");
    },
  });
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
      <h1 class="text-xl font-semibold text-gray-900">Create User</h1>
      <p class="text-sm text-gray-500 mt-0.5">Add a new user account</p>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <UserForm @submit="handleSubmit" @close="handleCancel" />
    </div>
  </div>
</template>
