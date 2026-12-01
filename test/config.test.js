import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("backend listens on the configured port and all interfaces", () => {
  const server = read("server.js");
  assert.match(server, /app\.listen\(config\.PORT,\s*['"]0\.0\.0\.0['"]/);
});

test("MongoDB connection uses the Compose service name", () => {
  const compose = read("docker-compose.yml");
  const properties = read("config/properties.js");
  assert.match(compose, /mongodb:\/\/mongodb:27017/);
  assert.match(properties, /mongodb:\/\/mongodb:27017/);
});

test("frontend uses the published backend port", () => {
  const auth = read("front/react-jwt-auth/src/services/auth-service.js");
  const posts = read("front/react-jwt-auth/src/services/user-post.js");
  assert.match(auth, /http:\/\/localhost:4000/);
  assert.match(posts, /http:\/\/localhost:4000/);
});
