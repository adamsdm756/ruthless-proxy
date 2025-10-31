import express from "express";
import cors from "cors";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(cors());

// ✅ Correct RunPod endpoint (no port, no slash!)
const TARGET = "https://wxeu7erob0udp-11434.proxy.runpod.net";

app.use(
  "/api",
  createProxyMiddleware({
    target: TARGET,
    changeOrigin: true,
    secure: false,
    ws: true,
    pathRewrite: { "^/api": "" },
  })
);

app.listen(8080, "0.0.0.0", () => {
  console.log("✅ CORS-free proxy running on port 8080");
});
