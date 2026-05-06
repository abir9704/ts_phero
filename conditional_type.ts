//conditional type : je type condition er upor nirvor kore

type A = null;
type B = undefined;

type C = A extends number ? true : B extends undefined ? true:false;

type Richpeoplesvehicle ={
    bike: string;
    car: string;
    ship: string;
};

type checkvehicle<T> = T extends keyof Richpeoplesvehicle ? true : false;

type hasbike = checkvehicle<"ship">;



type DataType<T> =T extends any[] ? "Large" : "Small";