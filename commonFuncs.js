export function alphabet() {
    return "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
}

export function offsetAlphabet(offset) {
    let alpha = alphabet();
    let offsetAlpha = alpha.slice(offset) + alpha.slice(0, offset);
    return offsetAlpha;
}

export function stripSpaces(inputString) {
    return inputString.split(" ").join("");
}

