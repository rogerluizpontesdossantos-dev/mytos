import next from "eslint-config-next";

/**
 * eslint-config-next (16.x) já expõe flat config nativo — não usamos
 * FlatCompat, que quebra com a estrutura de plugins do Next 16.
 */
const eslintConfig = [
  ...next,
  {
    ignores: [".next/**", "out/**", "node_modules/**"],
  },
];

export default eslintConfig;

