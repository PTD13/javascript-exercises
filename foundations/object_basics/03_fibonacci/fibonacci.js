const fibonacci = function(n) {
    if (Number.isInteger(n) && n > 0) {
        if (n <= 2) {
            return 1;
        }
        let a = 1;
        let b = 1;
        for (let i = 2; i < n; i++) {
            const temp = b;
            b += a;
            a = temp;
        }
        return b;
    }
    return "OOPS"
};

// Do not edit below this line
module.exports = fibonacci;
