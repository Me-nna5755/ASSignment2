let arr =[2,3,4,7,11]
let k = 5

var findKthPositive = function(arr, k) {
    let missingCount = 0;
    let currentNumber = 1;
   let i=0
    while (true) {
        if (i<arr.length &&arr[i]===currentNumber) {
            i++
        } else {
            missingCount++
            if (missingCount===k) {
                return currentNumber
            }
        }
        currentNumber++
    }
};

console.log(findKthPositive(arr, k) )