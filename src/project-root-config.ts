import { registerApplication, start } from "single-spa";

// registerApplication({
//   name: "@single-spa/welcome",
//   app: () =>
//     import(
//       /* webpackIgnore: true */ // @ts-ignore-next
//       "https://unpkg.com/single-spa-welcome/dist/single-spa-welcome.js"
//     ),
//   activeWhen: ["/"],
// });

registerApplication({
  name: "@project/project-login-mf",
  app: () =>
    import(
      /* webpackIgnore: true */ // @ts-ignore-next
      "@project/project-login-mf"
    ),
  activeWhen: ["/"],
});

start({
  urlRerouteOnly: true,
});
