let Q1 = 'number' + 3 + 3;
// 'number' + 3 → рядок + число = конкатенація
// 'number3' + 3 → знову конкатенація
resultQ1 ='number33'
console.log(resultQ1);


let Q2 = 'null + 3'
// null → 0 (при числовій операції)
// 0 + 3 = 3
resultQ2 ='3'
console.log(resultQ2);


let Q3 = '5 && \'qwerty\''
// && повертає перше falsy або останнє truthy
// 5 → truthy
// "qwerty" → truthy → повертається воно
resultQ3 ='qwerty'
console.log(resultQ3);


let Q4 =  +'40' + +'2' + "hillel"
// +'40' → 40
// +'2' → 2
// 40 + 2 = 42
// 42 + "hillel" → конкатенація
resultQ4 ='42hillel'
console.log(resultQ3=4);


let Q5 = '10' - 5 === 6
// '10' → 10 (числове перетворення)
// 10 - 5 = 5
// 5 === 6 → false
resultQ5 ='false'
console.log(resultQ5); 


let Q6 = 'true + false'
// true → 1
// false → 0
// 1 + 0 = 1
resultQ6 ='1'
console.log(resultQ6); 


let Q7 = '\'4px\' - 3'
// '4px' → NaN (неможливо перетворити в число)
// NaN - 3 = NaN
resultQ7 ='NaN'
console.log(resultQ7); 


let Q8 = '\'4\' - 3'
// '4' → 4
// 4 - 3 = 1
resultQ8 ='1'
console.log(resultQ8); 


let Q9 = '\'6\' + 3 ** 0'
// 3 ** 0 = 1
// '6' + 1 → конкатенація
resultQ9 ='61'
console.log(resultQ9);


let Q10 = '12 / \'6\''
// '6' → 6
// 12 / 6 = 2
resultQ10 ='2'
console.log(resultQ10);

let Q11 = '\'10\' + (5 === 6)'
// 5 === 6 → false
// '10' + false → '10false'
resultQ11 ='10false'
console.log(resultQ11);


let Q12 = 'null == \'\''
// null == '' → false
// null дорівнює тільки undefined
resultQ12 ='false'
console.log(resultQ12);


let Q13 = '3 ** (9 / 3)'
// 9 / 3 = 3
// 3 ** 3 = 27
resultQ13 ='27'
console.log(resultQ13);


let Q14 = '!!\'false\' == !!\'true\''
// 'false' → truthy → !! → true
// 'true' → truthy → !! → true
// true == true
resultQ14 ='true'
console.log(resultQ14);


let Q15 = '0 || \'0\' && 1'
// && має вищий пріоритет
// '0' && 1 → 1
// 0 || 1 → 1
resultQ15 ='1'
console.log(resultQ15);


let Q16 = '(+null == false) < 1'
// +null → 0
// 0 == false → true
// true → 1
// 1 < 1 → false
resultQ16 ='false'
console.log(resultQ16);


let Q17 =  false && true || true
// false && true → false
// false || true → true
resultQ17 ='true'
console.log(resultQ17);


let Q18 = 'false && (false || true)'
// (false || true) → true
// false && true → false
resultQ18 ='false'
console.log(resultQ18);

let Q19= '(+null == false) < 1 ** 5'
// +null → 0
// 0 == false → true
// 1 ** 5 = 1
// true → 1
// 1 < 1 → false
resultQ19 ='false'
console.log(resultQ19);