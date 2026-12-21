import { strings as encodedStrings, puzzleKeys } from "./encodedStrings.js";
import  { encode as encode19, decode as decode19 } from "./19.js";
import  { encode as encode20, decode as decode20 } from "./20.js";

console.log("19: ", decode19(encodedStrings[19].split(" ").join(""), puzzleKeys[19]));
console.log("20: ", decode20(encodedStrings[20].split(" ").join(""), puzzleKeys[20]));