"use strict";
const product = {
    id: 101,
    name: "Keyboard",
    price: 50
};
const getProductProp = (obj, key) => {
    return obj[key];
};
const named = getProductProp(product, "price");
console.log(named);
