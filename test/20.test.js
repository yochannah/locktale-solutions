import test from "node:test";
import assert from "node:assert/strict";
import { encode, decode } from "../20.js";

let key = "JEFSSICA";
let differentKey = "Hedgewitch";
let testNo = 20;

test("📝 " + testNo + "=======", () => {

  test(" encodes the sample input", {todo: true}, () => {
    //assert.equal(encode("ABCDEFGHIJKLMNOP", key), "AEIMBDFHJLNPCGKO");
    return "this is a stub";
  });

  test(" decodes the sample input", {todo: true}, () => {
    //assert.equal(decode("AEIMBDFHJLNPCGKO", key), "ABCDEFGHIJKLMNOP");
    return "this is a stub";

  });

  test("encode and decode results in the original input", () => {
    let input = "I dont know why she swallowed the fly";
    let encodedInput = encode(input, key);
    assert.equal(encodedInput, decode(encodedInput, key));
  });

  test(" different keys produce different outputs", () => {
    let input = "I dont know why she swallowed the fly";
    let encodedInput = encode(input, key);
    assert.notEqual(encodedInput, decode(encodedInput, differentKey));  
  });

});