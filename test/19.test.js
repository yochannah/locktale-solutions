import test from "node:test";
import assert from "node:assert/strict";
import { encode, decode } from "../19.js";

let testNo = 19;

test("📝 " + testNo + "=======", () => {


    test("encodes the sample input", () => {
    assert.equal(encode("ABCDEFGHIJKLMNOP", 3), "AEIMBDFHJLNPCGKO");
    });

    test("decodes the sample input", () => {
    assert.equal(decode("AEIMBDFHJLNPCGKO", 3), "ABCDEFGHIJKLMNOP");
    });

});