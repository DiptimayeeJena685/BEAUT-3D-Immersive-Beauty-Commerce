import type { NextConfig } from "next";
const config: NextConfig = {reactStrictMode:true, output:"export", trailingSlash:true, images:{unoptimized:true}, experimental:{cpus:2}};
export default config;
