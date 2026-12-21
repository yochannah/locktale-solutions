import test from "node:test";
import assert from "node:assert/strict";
import * as commonFuncs from "../commonFuncs.js";

let key = "Guacamole";
let testNo = "commonFuncs";

test("📝 " + testNo + "=======", () => {

    test(" alphabet is as expected", () => {
    assert.equal(commonFuncs.alphabet(), "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    });

    test(" offsetAlphabet works correctly", () => {
    assert.equal(commonFuncs.offsetAlphabet(3), "DEFGHIJKLMNOPQRSTUVWXYZABC");
    });

    test(" stripSpaces... strips spaces", () => {
    assert.equal(commonFuncs.stripSpaces("Hello World"), "HelloWorld");
    });


});
