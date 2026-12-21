import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { errorHandler } from "./middlewares/errorHandler";
import { router } from "./routes";

export const app = express();

// Render and the VPS place the application behind one reverse proxy. Trusting
// only that hop prevents an arbitrary forwarded chain from spoofing req.ip.
app.set("trust proxy", env.nodeEnv === "production" ? 1 : false);
app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: "16kb" }));

app.use("/api", router);

app.use(errorHandler);
