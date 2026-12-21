import * as commonFuncs from "./commonFuncs.js";

function initGrid(key) {
    let grid = [];
    for (let i = 0; i < key.length; i++) {
        grid[i] = commonFuncs.offsetAlphabet(i);
    }
    return grid;
}


export function decode(encodedString, key) {
    return true;
}

export function encode(decodedString, key) {
    let rowIndex = 0;
    decodedString = decodedString.toUpperCase();
    decodedString = commonFuncs.stripSpaces(decodedString);
    console.log("decodedString: " + decodedString);
    let encodedString = "";
    let grid = initGrid(key);
    let ab = commonFuncs.alphabet();
    for (let i = 0; i < decodedString.length; i++) {
        let unencodedChar = decodedString[i];
        let encodedChar = grid[rowIndex][ab.indexOf(unencodedChar)];
        rowIndex = incRowIndex(rowIndex, key);
        console.log(rowIndex);
        encodedString += encodedChar;
    }
    console.log("encodedString: " + encodedString);
    return encodedString;
}

function incRowIndex(rowIndex, key) {
    rowIndex = rowIndex + 1;
    if (rowIndex >= key.length) {
        rowIndex = 0;
    }
    return rowIndex;
}

