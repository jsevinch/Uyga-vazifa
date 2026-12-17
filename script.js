//if1

let A=2;

if (A>0) {
    A=A+1;
}

console.log(`A: ${A}`);

//if2

let Q=-1;

if (Q>0) {
    Q=Q+1;
}

else if (Q=0) {
    Q=10;
}
else {
    Q=Q-2;
}

console.log(`Q: ${Q}`);

//if3

let B=5;
let C=10;
let D=-1;

let musbat=0;
let manfiy=0;

if (B>0) {
    musbat++;
}
else {
    manfiy++;
}

if (C>0) {
    musbat++;
}
else {
    manfiy++;
}

if (D>0) {
    musbat++;
}
else {
    manfiy++;
}

console.log(`Musbat sonlar: ${musbat}`);
console.log(`Manfiy sonlar: ${manfiy}`);

//if4

if (B>C) {
    console.log(`Katta son: ${B}`);
}
else {
    console.log(`Katta son: ${C}`);
}

//if5

if (B<C) {
    console.log(`Eng kichik son: ${B}`);
}
else {
    console.log(`Eng kichik son: ${C}`);
}

//if6

if (B>C) {
    console.log(`${B}, ${C}`)
}
else {
    console.log(`${C}, ${B}`)
}

//if7

let A1=4;
let B1=100;

console.log(`A: ${A1}, B: ${B1}`);

//if8

let C1=A1;

if (A1==!B1) {
     A1=A1+B1;
     B1=C1+B1
}
else {
    A1=0;
    B1=0;
}

console.log(`A: ${A1}, B: ${B1}`);

//if9

if (A1==!B1 && A1>B1) {
    B1=A1;
}

else if (A1==!B1 && A1<B1) {
    A1=B1;
}

else {
    A1=0;
    B1=0;

}

console.log(`A: ${A1}, B: ${B1}`);

//if10

let A2=5;
let B2=12;
let C2=-8;
let kichik=0;

if (A2<B2 && A2<C2) {
    kichik=A2;
}
else if (B2<A2 && B2<C2) {
    kichik=B2;
}
else {
    kichik=C2;
}

console.log(`Eng kichik son: ${kichik}`);

//if11

let middle=0;

if (A2>B2 && A2<C2 || A2<B2 && A2>C2) {
    middle=A2;
}
else if (B2>A2 && B2<C2 || B2<A2 && B2>C2) { 
    middle=B2;
}
else {
    middle=C2;
}

console.log(`O'rta son: ${middle}`);

//if12

let katta1=0;
let katta2=0;

if (A2>B2 &&A2>C2) {
    katta1=A2;
}

else if (B2>A2 && B2>C2) {
    katta1=B2;
}
else {
    katta1=C2;
}

if (A2<katta1 && A2>B2 || A2>C2) {
    katta2=A2;
}

else if (B2<katta1 && B2>A2 || B2>C2) {
    katta2=B2;
}
else {
    katta2=C2;
}

console.log (`Eng katta yigindisi: ${katta1+katta2}`);

//if13

let A3=2;
let B3=8;
let C3=-1;

if (A3<B3 && A3<C3 && B3<C3) {
    A3=A3*2;
    B3=B3*2;
    C3=C3*2;
}

else {

    A3=A3*(-1);
    B3=B3*(-1);
    C3=C3*(-1);
}

console.log(`A: ${A3}, B: ${B3}, C: ${C3}`);

//if14

if (A3>B3 && A3>C3 && B3>C3 || A3<B3 && A3<C3 && B3<C3) {
    A3=A3*2;
    B3=B3*2;
    C3=C3*2;
}

else {

    A3=A3*(-1);
    B3=B3*(-1);
    C3=C3*(-1);
}

console.log(`A: ${A3}, B: ${B3}, C: ${C3}`);


//if15

let A4=9;
let B4=9;
let C4=9;
let D4=11;

if (son%2==0) {
    console.log (`${D4} juft son`);
}

else {
    console.log (`{D4} toq son`);
}

//if16

let X=12;

if (X<=0) {

    X=X*(-1);
}

else if (X>0 && X<2) {

    X=X*2;

}

else if (X>=2) {
    X=4;
}


//if18

let Y=123;

if (Y>0 && Y<10 && Y%2==0) {
    console.log(`${Y} bir xonali juft son`);
}

else if (Y>0 && Y<10 && Y%2==!0) {
    console.log (`${Y}  bir xonali toq son`);
}

else if (Y>9 && Y<100 && Y%2==0) {
    console.log (`${Y} ikki xonali just son`);
}

else if (Y>9 && Y<100 && Y%2==!0) {
    console.log (`${Y} ikki xonali toq son`);
}

else if (Y>99 && Y<1000 && Y*2==0) {
    console.log (`${Y} uch xonali juft son`);
}

else if (Y>99 && Y<1000 && Y*2==!0) {
    console.log (`${Y} uch xonali toq son`);
}



