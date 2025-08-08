function longestProductiveStreak(days, k) {
    let maxLen = 0;

    for (let start = 0; start < days.length; start++) {
        let zeroCount = 0;
        for (let end = start; end < days.length; end++) {
            if (days[end] === 0) {
                zeroCount++;
            }
    
            if (zeroCount <= k) {
                let currentLen = end - start + 1;
                maxLen = Math.max(maxLen, currentLen);
            } else {
            
                break;
            }
        }
    }

    return maxLen;
}
const days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
const k = 2;
console.log(longestProductiveStreak(days, k)); 