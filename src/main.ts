import { createApp } from "vue";
import "./style.css";
import App from "./app.vue";
import { router } from "./router";
import { VueQueryPlugin } from "@tanstack/vue-query";
import { queryClient } from "./libs/query/query-client";
import { createPinia } from "pinia";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(VueQueryPlugin, {
  queryClient,
});

app.mount("#app");
