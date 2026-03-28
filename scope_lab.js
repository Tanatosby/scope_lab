"use strict";
// Global scope
var globalVar = "I'm a global variable";
let globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a global constant";


{
// Block scope
var blockVar = "I'm a block-scoped var";
let blockLet = "I'm a block-scoped let";
const blockConst = "I'm a block-scoped const";
}
//Block Scope
//console.log(blockVar);
//console.log(blockLet);

function show(){
var functionVar = "I'm a block-scoped var";
let functionLet = "I'm a block-scoped let";
const functionConst = "I'm a block-scoped const";
}

show();

//console.log(functionVar); // Throws ReferenceError
//console.log(functionLet); // Throws ReferenceError
//console.log(functionConst); // Throws ReferenceError

{
// Block scope
let myblockletVar = "I'm a let variable declared in a block";
var myvarblockVar = "I'm a var variable declared in a block";
const myvarblockConst = "I'm a const variable declared in a block";

myblockletVar = "I can be reassigned";
myvarblockVar = "I can also be reassigned";
//myvarblockConst = "I cannot be reassigned"; 

}

myvarblockVar = "I can be reassigned outside the block as well";
a = 3;
myblockletVar = "I cannot be reassigned outside the block"; // Throws ReferenceError
console.log(myblockletVar);
console.log(a);
//myvarblockConst = "I cannot be reassigned outside the block"; // Throws ReferenceError


