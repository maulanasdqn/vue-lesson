<script setup lang="ts">
import Table from "@/components/DataTable.vue";
import Card from "@/components/Card.vue";
import { useUserComposable } from "@/composables/users/users.composable";
const { tableBody, tableHead } = useUserComposable();
</script>

<template>
  <Card title="Users Management">
    <Table :table-body="tableBody" :table-head="tableHead" />
  </Card>
</template>
