import { strings as encodedStrings } from "./encodedStrings.js";
import  { encode as encode19, decode as decode19 } from "./19.js";

console.log("19: ", decode19(encodedStrings[19].split(" ").join(""), 3));