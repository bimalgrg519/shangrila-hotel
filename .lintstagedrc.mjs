import path from "node:path";

const relative = (filenames) => filenames.map((file) => path.relative(process.cwd(), file));

const buildEslintCommand = (filenames) =>
  `eslint --fix ${relative(filenames)
    .map((file) => `"${file}"`)
    .join(" ")}`;

const config = {
  "*.{js,jsx,ts,tsx,mjs,cjs}": [buildEslintCommand, "prettier --write"],
  "*.{json,md,mdx,css,scss,html,yml,yaml}": "prettier --write",
};

export default config;
