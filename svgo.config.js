module.exports = {
  multipass: true,
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          // Prevents SVGO from destroying your group structural tags
          collapseGroups: false, 
          // Stops SVGO from stripping your IDs entirely
          cleanupIDs: false,
          // Stops SVGO from deleting custom Affinity metrics/namespaces
          removeUnknownsAndDefaults: false,
          cleanupNamespaces: false,
        },
      },
    },
    // 🎯 CRITICAL FIX: Forces SVGO to absolutely preserve your raw layout IDs
    {
      name: 'prefixIds',
      params: {
        prefix: false, // Prevents appending random prefixes to your IDs
      },
    },
  ],
};