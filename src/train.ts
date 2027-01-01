// Q - TASK
// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin. Agar qabul qilinayotgan ikkinchi string, objectning biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.
//MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true; Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

function hasProperty(obj: Record<string, any>, key: string): boolean {
    return key in obj;
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); // true
console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));  // false




/*
Traditional Frontend Development => SSR(Admin)=> EJS
Modern Frontend Development   => SPA(Users) => REACT

*/


// P - TASK
// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin. MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

// function objectToArray(obj: Record<string, unknown>): [string, unknown][] {
//     return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));










// O - TASK 
// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin. Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin
// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45
// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35 Qolganlari nested bo'lib yoki type'lari number emas.

// function calculateSumOfNumbers(arr: unknown[]): number {
//     let sum = 0;

//     for (const item of arr) {
//         if (typeof item === "number" && Number.isFinite(item)) {
//             sum += item;
//         }
//     }

//     return sum;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35])); // 45



/* Project Standards:
  - Logging standards
  - Naming standards:
      functio, method, variable => CAMEL
      class => PASCAL
      folder => KEBAB
      css => SNAKE
  - Error handling

*/
/*
Tradional Api
Rest Api
GraphQL Api

*/













// N - TASK
// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin. MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// function palindromCheck(str: string): boolean {
//     const reversed = str.split("").reverse().join("");
//     return str === reversed;
// }

// console.log(palindromCheck("dad")); // true
// console.log(palindromCheck("son")); // false




// M - TASK
// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va    hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

// function getSquareNumbers(arr: number[]) {
//     return arr.map((number: number) => ({
//         number: number,
//         square: number * number,
//     }));
// }

// console.log(getSquareNumbers([1, 2, 3]));




// console.log('Hello World!');


// L - TASK
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// function reverseSentence(str: string): string {
//     return str
//         .split(" ")
//         .map((word) => word.split("").reverse().join(""))
//         .join(" ");
// }

// console.log(reverseSentence("we like coding!")); // "ew ekil gnidoc"
