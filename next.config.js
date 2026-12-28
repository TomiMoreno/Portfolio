// things.tomimoreno.com shows the /things page and proxies the projects stored
// in the TomiMoreno/things repo, which GitHub Pages serves.
const THINGS_FILES = "https://tomimoreno.github.io/things";
const onThings = [{ type: "host", value: "things.tomimoreno.com" }];
const onPortfolio = [{ type: "host", value: "www.tomimoreno.com" }];

module.exports = {
  i18n: {
    locales: ["en", "es"],
    defaultLocale: "en",
  },
  async redirects() {
    return [
      // The gallery is gone: its projects are listed in things
      {
        source: "/en/gallery",
        destination: "https://things.tomimoreno.com/",
        permanent: false,
        locale: false,
      },
      {
        source: "/es/gallery",
        destination: "https://things.tomimoreno.com/es",
        permanent: false,
        locale: false,
      },
      {
        source: "/:locale(en|es)/project/:file(waves-v[12]\\.html)",
        destination: "/:file",
        permanent: false,
        locale: false,
      },
      {
        source: "/en/things",
        has: onPortfolio,
        destination: "https://things.tomimoreno.com/",
        permanent: false,
        locale: false,
      },
      {
        source: "/es/things",
        has: onPortfolio,
        destination: "https://things.tomimoreno.com/es",
        permanent: false,
        locale: false,
      },
      {
        // /encajonado -> /encajonado/index.html, so relative paths keep working
        source: "/:locale(en|es)/:project((?!things$)[a-z0-9-]+)",
        has: onThings,
        destination: "/:project/index.html",
        permanent: false,
        locale: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: onThings, destination: "/things" },
        {
          source: "/:locale(en|es)/:file([\\w-]+\\.html)",
          has: onThings,
          destination: `${THINGS_FILES}/:file`,
          locale: false,
        },
        {
          source: "/:locale(en|es)/:project([a-z0-9-]+)/:file+",
          has: onThings,
          destination: `${THINGS_FILES}/:project/:file+`,
          locale: false,
        },
      ],
    };
  },
};
