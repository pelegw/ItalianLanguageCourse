#!/usr/bin/env node
/* Prints the INVITE_CODE_SHA512 line for .env. The code is read from the keyboard, not from the
   command line, so it does not end up in the shell history:  node tools/invite-hash.js */
const crypto = require("node:crypto");
const rl = require("node:readline").createInterface({ input: process.stdin, output: process.stderr });
rl.question("Invite code: ", (code) => {
  rl.close();
  code = code.trim();
  if (!code) { console.error("No code given."); process.exit(1); }
  console.log("INVITE_CODE_SHA512=" + crypto.createHash("sha512").update(code, "utf8").digest("hex"));
});
