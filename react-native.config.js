/**
 * RN CLI expects sourceDir to be the Android *tree root* (folder that contains the `app` module).
 * This repo keeps Gradle at the repo root with `:app`, not `android/app`.
 */
module.exports = {
  project: {
    android: {
      sourceDir: '.',
    },
  },
};
