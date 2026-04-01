import axios from "axios";
import { env } from "../../config/env";

export const evo = axios.create({
  baseURL: env.EVOLUTION_API_URL,
  headers: {
    "content-type": "application/json",
    apikey: env.EVOLUTION_API_KEY,
  },
});
