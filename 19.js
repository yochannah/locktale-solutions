var input="T I T N R G R O A A H T S N I O E O N N T E E W M N P E R D A U L M I H D A P E";
input = input.split(" ");
const rails=3;

function initRailLoc() {
    return {
        direction: 'down',
        current: 0
    };
}

function nextRailLoc(railLoc, rails) { 
        // update railLoc
        if (railLoc.direction === 'down') {
            railLoc.current++;
            if (railLoc.current === rails - 1) {
                railLoc.direction = 'up';
            }
        } else {
            railLoc.current--;
            if (railLoc.current === 0) {
                railLoc.direction = 'down';
            }
        }
    return railLoc;
}

function bounceOffRails(stringToBounce=input, rails) {
    // init
    var { i, storage } = initStorage(rails);
    let railLoc = initRailLoc();
    //iterate through input and push to storage
    for (var i=0; i<stringToBounce.length; i++) {
        // push to storage
        storage[railLoc.current].push(stringToBounce[i]);
        // update railLoc
        railLoc = nextRailLoc(railLoc, rails);
    }
    return storage;
}

function initStorage(rails) {
    let storage = {};
    for (var i = 0; i < rails; i++) {
        storage[i] = [];
    }
    return { i, storage };
}

export function encode(stringToEncode, rails) {
    let railed = bounceOffRails(stringToEncode, rails);
    let encoded = "";
    for (var i=0; i<rails; i++) {
        let tmp = railed[i].join("");
        encoded += tmp;
    }
    return encoded;
}

console.log("Encoding: ", encode("ABCDEFGHIJKLMNOP", rails));

function getMaxRailGap(rails) {
    return (rails*2)-3;
}

function getAllRailGaps(rails) {
    let maxRailGap = getMaxRailGap(rails);
    console.log("Max Rail Gap: ", maxRailGap);
    let railGaps = [];
    for (var i=0; i<rails; i++) {
        let gapa = maxRailGap - (i*2);
        let gapb = (i*2)-1;

        if (gapa == maxRailGap) {
            gapb = 0;
        } else if (gapb == maxRailGap) {
            gapa = 0;
        }

        railGaps.push([Math.abs(gapa), Math.abs(gapb)]);
    }
    return railGaps;
}

export function decode(encodedString, rails) {
    const railLengths = Array(rails).fill(0);
    let railLoc = initRailLoc();

    for (var i = 0; i < encodedString.length; i++) {
        railLengths[railLoc.current]++;
        railLoc = nextRailLoc(railLoc, rails);
    }

    const storage = initStorage(rails).storage;
    let offset = 0;

    for (var i = 0; i < rails; i++) {
        storage[i] = encodedString
            .slice(offset, offset + railLengths[i])
            .split("");
        offset += railLengths[i];
    }

    let decoded = "";
    railLoc = initRailLoc();

    for (var i = 0; i < encodedString.length; i++) {
        decoded += storage[railLoc.current].shift();
        railLoc = nextRailLoc(railLoc, rails);
    }

    return decoded;
}
