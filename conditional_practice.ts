

type DataType<T> =T extends any[] ? "Large" : "Small";

type A = DataType<number[]>;

type D = DataType<number>;  
