<script setup lang="ts">
import { reactive } from "vue";
import type { User } from "@/api/users";

const props = defineProps<{
  user?: User;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "submit", data: { name: string; username: string; email: string }): void;
}>();

const isEdit = !!props.user;

const form = reactive({
  name: props.user?.name ?? "",
  username: props.user?.username ?? "",
  email: props.user?.email ?? "",
});

const handleSubmit = () => {
  if (!form.name.trim() || !form.username.trim() || !form.email.trim()) return;
  emit("submit", { ...form });
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="flex flex-col gap-5">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div class="flex flex-col gap-1.5">
        <label for="name" class="text-sm font-medium text-gray-700">Name</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          placeholder="John Doe"
          class="h-10 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
        />
      </div>

      <div class="flex flex-col gap-1.5">
        <label for="username" class="text-sm font-medium text-gray-700">Username</label>
        <input
          id="username"
          v-model="form.username"
          type="text"
          required
          placeholder="johndoe"
          class="h-10 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
        />
      </div>
    </div>

    <div class="flex flex-col gap-1.5">
      <label for="email" class="text-sm font-medium text-gray-700">Email</label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        required
        placeholder="john@example.com"
        class="h-10 px-3 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
      />
    </div>

    <div class="flex items-center justify-end gap-2.5 pt-3 border-t border-gray-100">
      <button
        type="button"
        @click="emit('close')"
        class="h-9 px-4 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="h-9 px-5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
      >
        {{ isEdit ? "Save Changes" : "Create User" }}
      </button>
    </div>
  </form>
</template>
