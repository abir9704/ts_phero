TypeScript-এর built-in helper types যেগুলো দিয়ে existing type কে modify করে নতুন type বানানো যায়।

👉 Utility types = type toolbox 🔧

Partial → loose (optional)
Required → strict (mandatory)
Pick → select few
Omit → remove few
Readonly → lock
Record → map style object


Partial<T>

👉 সব properties optional করে দেয়

type User = {
  name: string;
  age: number;
};

type PartialUser = Partial<User>;

result:

{
  name?: string;
  age?: number;
}