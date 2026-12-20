import test from "node:test";
import assert from "node:assert/strict";
import { encode } from "../19.js";

test("encodes the sample input", () => {
  assert.equal(encode("ABCDEFGHIJKLMNOP", 3), "AEIMBDFHJLNPCGKO");
});