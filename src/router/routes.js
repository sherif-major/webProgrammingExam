const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      { path: "/", component: () => import("src/pages/Todo-item.vue") },
      { path: "/Todo-item", component: () => import("src/pages/Todo-item.vue") },
      { path: "/login", component: () => import("src/pages/login.vue") },
      { path: "/erkek_giyim", component: () => import("src/pages/erkek_giyim.vue") },
      { path: "/favorilerim", component: () => import("src/pages/favorilerim.vue") },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.)",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
