const product ={
    id:101,
    name: "Keyboard",
    price: 50
};

const getProductProp =<T, K extends keyof T>(obj:T,key:K):T[K]=>{

    return obj[key];

}

const named = getProductProp(product, "price");
console.log(named);