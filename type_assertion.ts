let secretValue: unknown = "typescript is awesome";

const uppercasestring = (secretValue as string).toUpperCase();

console.log(uppercasestring);