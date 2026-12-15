import test from "node:test";
import assert from "node:assert/strict";
import {updateQuantity,calculateTotals,validateLines} from "../lib/commerce.ts";
const catalog=[{id:"a",price:3000},{id:"b",price:8000}];
test("quantity update adds, replaces, caps, removes",()=>{
 let lines=updateQuantity([],"a",2);assert.deepEqual(lines,[{id:"a",quantity:2}]);
 lines=updateQuantity(lines,"a",50);assert.equal(lines[0].quantity,10);
 assert.deepEqual(updateQuantity(lines,"a",0),[]);
});
test("totals and shipping are calculated from trusted prices",()=>{
 assert.deepEqual(calculateTotals([{id:"a",quantity:1}],catalog),{subtotal:3000,shipping:250,total:3250});
 assert.deepEqual(calculateTotals([{id:"b",quantity:1}],catalog),{subtotal:8000,shipping:0,total:8000});
 assert.deepEqual(calculateTotals([],catalog),{subtotal:0,shipping:0,total:0});
});
test("invalid or tampered requests are rejected",()=>{
 for(const input of [null,[],[{id:"unknown",quantity:1}],[{id:"a",quantity:0}],[{id:"a",quantity:1.5}],[{id:"a",quantity:11}],[{id:"a",quantity:1},{id:"a",quantity:2}]])assert.equal(validateLines(input,catalog),null);
 assert.deepEqual(validateLines([{id:"a",quantity:1,price:1}],catalog),[{id:"a",quantity:1}]);
});
