type Person={
    name: string;
    age: number;
};

type JobDetails={
    role: string;
    salary: number
};

type Employee = Person | JobDetails;



const getProfile=(emp:employee1):string=>{

    

    return `${emp.name}, ${emp.role}`; 

}

const employee1: Employee = {
  name: "Abir",
  age: 25,
  role: "Developer",
  salary: 50000,
};


const result = getProfile(employee1);
console.log(result);