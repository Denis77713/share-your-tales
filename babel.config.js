module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@app": "./components/app",
            "@processes": "./components/processes",
            "@pages": "./components/pages",
            "@widgets": "./components/widgets",
            "@features": "./components/features",
            "@entities": "./components/entities",
            "@shared": "./components/shared",
          },
          extensions: [
            ".ios.js",
            ".android.js",
            ".js",
            ".jsx",
            ".json",
            ".ts",
            ".tsx",
            ".native.js",
          ],
        },
      ],
    ],
  };
};
