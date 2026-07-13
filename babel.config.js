module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // No need to add the Reanimated/Worklets plugin manually — since SDK 54,
    // babel-preset-expo detects react-native-reanimated / react-native-worklets
    // and configures their babel plugins automatically.
  };
};
