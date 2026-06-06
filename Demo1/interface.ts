export interface IUser {
    name: string;
    age?: number;
    id: number;
    email: string;
}

let user : IUser = { name: "John", id: 1, email: ""};

    //destructs the variable
    //aliases the key
let {name: userName, email: userLogin} : IUser = { name: "John", id: 1, email: ""};

//can now straight be accessed
userLogin = "";

interface Employees extends IUser {
    salary: number;
}

let employee: Employees = {name: "John", id: 1, email: "", salary: 1000};

//export makes it available outside this file
export interface Login {
    Login(): IUser;
}

let [user1, user2, ...restOfUsers]: IUser[] = [
    {name: "John", id: 1, email: ""},
    {name: "John1", id: 2, email: ""},
    {name: "John2", id: 3, email: ""},
    {name: "John3", id: 4, email: ""},
    {name: "John4", id: 5, email: ""},
];

console.log(user1);
console.log(user2);
console.log(restOfUsers);

let filterResult = restOfUsers.filter(user => user.id > 3);
console.log(filterResult);