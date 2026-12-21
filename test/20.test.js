import test from "node:test";
import assert from "node:assert/strict";
import { encode, decode } from "../19.js";

let key = "JEFSSICA";
let testNo = 20;

test(testNo + " encodes the sample input", {todo: true}, () => {
  //assert.equal(encode("ABCDEFGHIJKLMNOP", key), "AEIMBDFHJLNPCGKO");
  return "this is a stub";
});

test(testNo + " decodes the sample input", {todo: true}, () => {
  //assert.equal(decode("AEIMBDFHJLNPCGKO", key), "ABCDEFGHIJKLMNOP");
  return "this is a stub";

});