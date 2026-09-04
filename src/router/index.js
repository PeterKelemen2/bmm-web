import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    /*
      The component library. It is a working page and not a build-time artefact, so the
      controls can be tightened against the real tokens in a browser.
    */
    path: "/components",
    name: "components",
    component: () => import("@/views/ComponentsView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  /* An anchor in the section list of the library has to land on its section. */
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return savedPosition ?? { top: 0 };
  },
});

export default router;
