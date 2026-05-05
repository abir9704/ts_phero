type UserResponse = {
   info?: {
        address?: {
             zipCode?: string;
}
}
};

const userobj:UserResponse ={
    info:"passkey",
}


const getZipCode=(userkeyobj:userobj):string=>{

  return userkeyobj.info?.address?.zipCode ?? "00000";

}

const result = getZipCode(userobj);
console.log(result);