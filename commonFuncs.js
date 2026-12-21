module.exports = {
    alphabet : function() { return "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; },
    offsetAlphabet : function(offset) {
        let alpha = this.alphabet();
        let offsetAlpha = alpha.slice(offset) + alpha.slice(0, offset);
        return offsetAlpha;
    }
};
