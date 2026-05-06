// const arrayofNum : number[]= [1,4,6];

// const arrayofstring: string[] = ["1", "4", "6"];

// const arrayofstringusingmap: string[] = 
// arrayofNum.map((num)=>num.toString());

// console.log(arrayofstringusingmap);


type User= {
    name:string;
    age: number;
};

type userboolean = {
    [K in keyof User]:boolean;
};

type Product = {
    title:string;
    price: number;
};

type ProductFlags = {
    [K in keyof Product]: boolean;
};



// generic type map diye create kora hocche

type ToBoolean<T> = {
  [K in keyof T]: boolean;
};

type Users = {
  name: string;
  age: number;
};

type players = {
    class: boolean;
    name: string;
}


type Dictionary<T> = {
  [key: string]: T;
};

type StringDict = Dictionary<string>;

type UserBoolean = ToBoolean<Users>;
type playersboolean= ToBoolean<players>;

// dynamic value type

type Box<T> = {
  value: T;
};

type StringBox = Box<string>;
type NumberBox = Box<number>;


