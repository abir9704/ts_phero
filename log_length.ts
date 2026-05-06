const logLength =<T extends { length: number }>(input: T):number=>{
   return input.length;
}

const res=logLength(10);
const result2=logLength([3,2,3,5,5]);
const result3=logLength("string");


console.log(result2);
console.log(result3);
console.log(res);