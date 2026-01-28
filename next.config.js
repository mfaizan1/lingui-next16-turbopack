/** @type {import("next").NextConfig} */
const config = {
  experimental: {
    swcPlugins: [["@lingui/swc-plugin", {}]],
  },
};

export default config;
