import express from "express";
import cors from "cors";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

// 💀 Kill all CORS restrictions
app.use(cors());

// ✅ Correct RunPod Ollama endpoint (no slash, correct port)
const TARGET = "https://wlxeu7erob0udp-11434.proxy.runpod.net:11434";

app.use(
  "/api",
  createProxyMiddleware({
    target: TARGET,
    changeOrigin: true,
    secure: false, // <── 🧠 THIS FIXES blank responses (ignore SSL)
    ws: true,      // <── allows streaming responses
    pathRewrite: {
      "^/api": "", // <── correct rewrite (no broken paths)
    },
  })
);

app.listen(8080, "0.0.0.0", () => {
  console.log("🔥 CORS-Free Proxy Running → http://localhost:8080/api");
});
