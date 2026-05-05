type CartItem = {
name: string;
price: number;
quantity?: number;
};

const carItem:CarItem ={
    name:"ferrari",
    price: 250,
    quantity: 170,
    
}

const calculateTotal=(cars:carItem):number=>{

    const {name,price,quantity=1}=cars;
    // console.log(name);


    
    return price*quantity;

}

const tps= calculateTotal(carItem);
console.log(tps);