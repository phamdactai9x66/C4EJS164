// bai 1

const length = 100;

const width = 50;

const area = length * width;

const perimeter = 2 * (length + width);

console.log(`area (diện tích): ${area} perimeter (chu vi): ${perimeter}`);

// bai 2

const S = 12345;

const gio = (S - (S % 3600)) / 3600;

const phut = ((S % 3600) - ((S % 3600) % 60)) / 60;

const giay = S - phut * 60 - gio * 3600;

// 3h 25m 45s

// console.log(gio + "h " + phut + "m " + giay + "s");

// console.log(`${gio}h ${phut}' ${giay}''`);

// bai 3

// const luyThua = 2;

// const coSo = 5;

// const result = Math.pow(coSo, luyThua);

// console.log("result: " + result);

// bai 4

// bai 5

// const x1 = 1;

// const x2 = 3;

// const y1 = 2;

// const y2 = 4;

// const result = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

// console.log("result: " + result);

// bai 6

const a = 100;

const b = 20;

const c = 50;

// max
const checkMax = Math.max(a, b, c);

console.log("firstIsMax: " + checkMax === a);
