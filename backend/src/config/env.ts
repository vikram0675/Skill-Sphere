import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 5000,
  uri: process.env.COGNODB_URI || "",
  username: process.env.COGNODB_USERNAME || "",
  password: process.env.COGNODB_PASSWORD || "",
};