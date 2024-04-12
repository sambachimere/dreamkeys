const styleguide = require('@vercel/style-guide/prettier');

module.exports = {
  ...styleguide,
  printWidth: 120,
  semi: true,
  singleQuote: false,
  plugins: [
    ...styleguide.plugins, //
    'prettier-plugin-tailwindcss',
  ],
};
