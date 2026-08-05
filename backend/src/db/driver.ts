import neo4j from "neo4j-driver";
import { env } from "../config/env";

const driver = neo4j.driver(
  env.uri,
  neo4j.auth.basic(env.username, env.password)
);

export default driver;