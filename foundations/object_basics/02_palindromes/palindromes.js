const palindromes = function (str) {
    const alphanumeric = "abcdefghijklmnopqrstuvwxyz1234567890";
    const chars = str.toLowerCase();
    let left = 0;
    let right = chars.length - 1;

    while (left < right) {
        if (!(alphanumeric.includes(chars[left]))) {
            left++;
            continue;
        }
        if (!(alphanumeric.includes(chars[right]))) {
            right--;
            continue;
        }
        if (chars[left] !== chars[right]) {
            return false;
        }

        left++;
        right--;
    }
    return true;
    
};

// Do not edit below this line
module.exports = palindromes;
