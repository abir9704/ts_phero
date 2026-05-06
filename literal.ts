const Colors = {
Primary: "RED",
Secondary: "BLUE"
} as const;

type ValidColor = typeof Colors;

const setColor=(c:ValidColor)=>{

    console.log(`Setting color to ${c}`);

}

const result= setColor("BLUE");
console.log(result);