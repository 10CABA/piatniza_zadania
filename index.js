//  Задача 1
function containsChar(str, letter) {
    return str.includes(letter)
}
//console.log(containsChar('hello', 'e'));
//console.log(containsChar('world', 'z'));
//console.log(containsChar('Hello', 'h'));


//  Здача 2
function reverse(str) {
    return str.split('').reverse().join('')
}
//console.log(reverse('listen'));
//console.log(reverse('hello'));


// Задча 3
function wordsToRegister(str) {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str[i].toLowerCase()
        } else {
            result += str[i].toUpperCase()
        }
    }
    return result;
}
//console.log(wordsToRegister('hello'));
//console.log(wordsToRegister('test test'));


//  Задача 4
function sumOfDigitsInString(str) {
    let sum = 0;
    for (let letter of str) {
        const num = +letter
        if (!isNaN(num)) {
            sum += num
        }
    }
    return sum
}
//console.log(sumOfDigitsInString('abc123')); // 6
//console.log(sumOfDigitsInString('5 apples and 3 oranges')); // 8


//  Задача 5
function checkChars(str, numba, IN) {
    if (!str.includes(numba)) {
        return 'Error';
    }
    return str.replaceAll(numba, IN);
}
//console.log(checkChars('Test!', '!', '?')); // 'Test?'
//console.log(checkChars('Hello world', 'a', 'b')); // 'Error'
//console.log(checkChars('hexlet', 'e', 'o')); // 'hoxlot'




















/*
function containsChar(x7123_0xzw_134, x7123_0xzv134){return x7123_0xzw_134.includes(x7123_0xzv134)}                                                                                                                             //Задача1
function reverse(x7125_0xzw_164){return x7125_0xzw_164.split('').reverse().join('')}                                                                                                                                            //Задача2
function wordsToRegister(x153_0x1334){let x155_0x1334 = '';for (let i=0;i<x153_0x1334.length;i++){if(i%2===0){x155_0x1334+=x153_0x1334[i].toLowerCase()}else{x155_0x1334+=x153_0x1334[i].toUpperCase()}}return x155_0x1334;}    //Задача3
function sumOfDigitsInString(x1SS_0x1334){let x15S_0x1334=0;for(let x15S_0xl334 of x1SS_0x1334){const x15S_0x1334=+x15S_0xl334; if(!isNaN(x15S_0x1334)){x15S_0x1334+=x15S_0x1334}}return x15S_0x1334}                           //Задача4
function checkChars(x15S_0x1334, X15S_0x1334, X155_0x1334){if(!x15S_0x1334.includes(X15S_0x1334)){return'Error'}return x15S_0x1334.replaceAll(X15S_0x1334, X155_0x1334);}                                                       //Задача5
*/