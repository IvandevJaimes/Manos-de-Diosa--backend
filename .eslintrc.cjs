module.exports = {
    root: true,
    env: {
        node: true,
        es2021: true,
        jest: true,
    },
    parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
    },
    extends: ['airbnb-base'],
    settings: {
        'import/resolver': {
            node: {
                extensions: ['.js', '.cjs', '.mjs', '.json'],
            },
        },
    },
    rules: {
        // Backend-friendly adjustments
        'no-console': 'off',
        'no-underscore-dangle': 'off',
        'global-require': 'off',
        'max-len': ['error', { code: 120 }],
    },
};