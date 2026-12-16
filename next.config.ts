
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      "PlaBla_WebBuild",
      "PlaBla_WebBuild_V2",
      "PlaBla_WebBuild_V3",
      "PlaBla_WebBuild_V4",
      "PlaBla_WebBuild_V5",
    ].flatMap((folder) => [
      {
        source: `/${folder}/Build/${folder}.framework.js.br`,
        headers: [
          { key: "Content-Encoding", value: "br" },
          { key: "Content-Type", value: "application/javascript" },
        ],
      },
      {
        source: `/${folder}/Build/${folder}.wasm.br`,
        headers: [
          { key: "Content-Encoding", value: "br" },
          { key: "Content-Type", value: "application/wasm" },
        ],
      },
      {
        source: `/${folder}/Build/${folder}.data.br`,
        headers: [
          { key: "Content-Encoding", value: "br" },
          { key: "Content-Type", value: "application/octet-stream" },
        ],
      },
    ]);
  },
};

export default nextConfig;
