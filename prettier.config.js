const styleguide = require('@vercel/style-guide/prettier');

module.exports = {
  ...styleguide,
  printWidth: 120,
  semi: true,
  plugins: [
    ...styleguide.plugins, //
    'prettier-plugin-tailwindcss',
  ],
};
