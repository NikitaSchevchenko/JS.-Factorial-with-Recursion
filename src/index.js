'use strict'

function factorial(n){
    if (
        typeof n !== "number" 
        || Number.isNaN(n) 
        || n < 0
    ) {
        return NaN;
    }

    if(n === 1){
        return 1;
    }

    return n * factorial(n-1);
}

console.log(factorial(7))
