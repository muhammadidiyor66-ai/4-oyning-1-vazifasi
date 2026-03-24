// let son =  [1,2,3,4,5,6,7,8,9];
// // son[7]=100;
// // son.push(948);
// let num = son.pop();
// console.log(son);
// let name = [
//     'Omadbek',
//     'Sardorbek',
//     'Xilolaxon',
//     'Jumanazar',
//     'Abdulloh',
//     'Uspandiyor',
//     'Umidajan',
//     'Zohidaxon',
//     'Dostonbek'
// ];
// if (name.endsWith("xon")) {
//     console.log(name + "Qiz bola");
// }else if(name.endsWith("bek")){
//     console.log(name + "Ogil bola");
//
// let son1 = nums[0];
//     let son2 = nums[1];
//     let son3 = nums[2];
//     let son4 = nums[3];
//     let son5 = nums[4];
//     let son6 = nums[5];
//     let son7 = nums[6];
// nums[0]=son1;
// nums[1]=son2;
// nums[2]=son3;
// nums[3]=son4;
// nums[4]=son5;
// nums[5]=son6;
// nums[6]=son7;
// console.log(son1+son2+son3+son4+son5+son6+son7);
// let nums = [2, 3, 455, 66, 6, 6, 6];
// function toplus(nums) {
//     let jami = 0;
//      for(let n = 0; n<nums.length; n++){
//         jami = jami + nums[n];
//      }
//      return jami;
// }
// console.log(toplus(nums));

// let nums = [1, 2, 33, 44, 5, 6, 4, 7, 8, 87];
// function totoqjuft(nums) {
//   for (let n = 0; n < nums.length; n++) {
//     if (nums[n] % 2 === 0) {
//         console.log(nums[n] + " Bular juftlar");
//     }else{
//         console.log(nums[n] + " Bular toqlar");
//     }
//   }
// }
// totoqjuft(nums);
// 1 Array ichidagi eng katta sonni toping.
// let son = [100, 919, 9,391, 20, -22];
// function tobig(...n) {
//    return n;
// }
// console.log(tobig(son));
// Umumiy ma'lumotlar
const sonlar = [12, -5, 8, 21, -3, 10, 4, 7, 12, 4];
const sozlarlar = ["olma", "Behi", "Anor", "nok", "Gilos"];

console.log("--- Sonlar bilan ishlash ---");

// 1. Eng katta son
const maxSon = Math.max(...sonlar);
console.log("1. Max:", maxSon);

// 2. Eng kichik son
const minSon = Math.min(...sonlar);
console.log("2. Min:", minSon);

// 3. Juft sonlar
const juftlar = sonlar.filter(n => n % 2 === 0);
console.log("3. Juftlar:", juftlar);

// 4. Toq sonlar
const toqlar = sonlar.filter(n => n % 2 !== 0);
console.log("4. Toqlar:", toqlar);

// 5. Musbat sonlar
const musbatlar = sonlar.filter(n => n > 0);
console.log("5. Musbatlar:", musbatlar);

// 6. Manfiy sonlar
const manfiylar = sonlar.filter(n => n < 0);
console.log("6. Manfiylar:", manfiylar);

// 7. Yig‘indi
const yigindi = sonlar.reduce((sum, n) => sum + n, 0);
console.log("7. Yig'indi:", yigindi);

// 8. O‘rtacha
const ortacha = yigindi / sonlar.length;
console.log("8. O'rtacha:", ortacha);

// 9-12. Miqdorlar
console.log("9. Juftlar soni:", juftlar.length);
console.log("10. Toqlar soni:", toqlar.length);
console.log("11. Musbatlar soni:", musbatlar.length);
console.log("12. Manfiylar soni:", manfiylar.length);

// 19. 5 dan kattalar
const beshdanKatta = sonlar.filter(n => n > 5);
console.log("19. 5 dan kattalar:", beshdanKatta);

// 20. 3 ga bo'linadiganlar
const uchtalik = sonlar.filter(n => n % 3 === 0);
console.log("20. 3 ga bo'linadiganlar:", uchtalik);


console.log("\n--- Stringlar bilan ishlash ---");

// 13. Katta harf
const kattaHarf = sozlarlar.map(s => s.toUpperCase());
console.log("13. Katta harf:", kattaHarf);

// 14. Kichik harf
const kichikHarf = sozlarlar.map(s => s.toLowerCase());
console.log("14. Kichik harf:", kichikHarf);

// 15. Teskari string
const teskariSoz = sozlarlar.map(s => s.split('').reverse().join(''));
console.log("15. Teskari stringlar:", teskariSoz);

// 16. Uzunliklar
const uzunliklar = sozlarlar.map(s => s.length);
console.log("16. Uzunliklar:", uzunliklar);

// 17. Eng uzun string
const engUzun = sozlarlar.reduce((a, b) => a.length > b.length ? a : b);
console.log("17. Eng uzun:", engUzun);

// 18. Eng qisqa string
const engQisqa = sozlarlar.reduce((a, b) => a.length < b.length ? a : b);
console.log("18. Eng qisqa:", engQisqa);

// 24. 'a' harfi borlar
const aHarfli = sozlarlar.filter(s => s.toLowerCase().includes('a'));
console.log("24. 'a' harfi borlar:", aHarfli);

// 25. Bosh harf katta
const boshHarfKatta = sozlarlar.map(s => s[0].toUpperCase() + s.slice(1).toLowerCase());
console.log("25. Bosh harf katta:", boshHarfKatta);


console.log("\n--- Noyoblik va Tartib ---");

// 21. Takrorlanadigan elementlar
const takrorlar = sonlar.filter((n, i) => sonlar.indexOf(n) !== i);
console.log("21. Takrorlanadiganlar:", [...new Set(takrorlar)]);

// 22. Noyob elementlar
const noyoblar = [...new Set(sonlar)];
console.log("22. Noyob elementlar:", noyoblar);

// 23. Teskari tartibdagi array
const teskariArray = [...sonlar].reverse();
console.log("23. Teskari tartibdagi array:", teskariArray);
