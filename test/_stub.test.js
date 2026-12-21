import test from "node:test";
import assert from "node:assert/strict";
import { encode, decode } from "../19.js";

let key = "Guacamole";
let testNo = 999;

test(testNo + " encodes the sample input", () => {
  console.log("✌️ encode test for " + testNo + " is a stub");
  //assert.equal(encode("ABCDEFGHIJKLMNOP", key), "AEIMBDFHJLNPCGKO");
  return "this is a stub";
});

test(testNo + " decodes the sample input", () => {
  //assert.equal(decode("AEIMBDFHJLNPCGKO", key), "ABCDEFGHIJKLMNOP");
  console.log("✌️ decode test for " + testNo + " is a stub");
  return "this is a stub";

});