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
    let storage = {};
    for (var i=0; i<rails; i++) {
        storage[i] = [];
    }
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

export function encode(stringToEncode, rails = 3) {
    let railed = bounceOffRails(stringToEncode, rails);
    let encoded = "";
    for (var i=0; i<rails; i++) {
        let tmp = railed[i].join("");
        encoded += tmp;
        console.log("Rail ", i, ": ", tmp);
    }
    return encoded;
}

console.log("Encoding: ", encode("ABCDEFGHIJKLMNOP", rails));

function getMaxRailGap(rails) {
    return (rails*2)-1;
}

function GetAllRailGaps(rails) {
    let maxRailGap = getMaxRailGap(rails);
    let railGaps = [];
    for (var i=0; i<rails; i++) {
        railGaps.push(maxRailGap - (i*2));
    }
    return railGaps;
}

export function decode(encodedString, rails) {
    let theString = encodedString.split("").reverse();
    let railLoc = initRailLoc();
    let storage = bounceOffRails(encodedString, rails);
    let decoded = "";
    for (var i=0; i<encodedString.length; i++) {
        decoded += storage[railLoc.current].shift();
        railLoc = nextRailLoc(railLoc, rails);
    }
    return decoded;
}
