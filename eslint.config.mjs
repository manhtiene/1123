// eslint.config.mjs
import { FlatCompat } from '@eslint/eslintrc';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactPlugin from 'eslint-plugin-react';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// Chuyển từ ESM __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default [
  ...compat.extends('next/core-web-vitals'),
  {
    plugins: {
      'jsx-a11y': jsxA11y,
      react: reactPlugin,
    },
    extends: ['prettier'],
    rules: {
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/anchor-is-valid': 'warn',
      'react/jsx-key': 'warn',
      semi: ['error', 'always'],
      quotes: ['error', 'double'],
      'no-unused-vars': ['warn'],
      eqeqeq: ['error', 'always'],
      'no-console': ['warn'],
    },
  },
];
