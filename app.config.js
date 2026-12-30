// Completa app.json con los colores del tema, para no repetirlos.
const { light } = require('./src/theme/themes.json');

module.exports = ({ config }) => ({
  ...config,
  plugins: config.plugins.map((plugin) =>
    Array.isArray(plugin) && plugin[0] === 'expo-splash-screen'
      ? [plugin[0], { ...plugin[1], backgroundColor: light.colors.primary }]
      : plugin,
  ),
});
