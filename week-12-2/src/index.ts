interface User {
    id: string;
    name : string;
    age: number;
    email: string;
    password: string
}

// function sumOfAge(user1 : User, user2 : User) {
//     return user1.age + user2.age;
// }
 
// const age = sumOfAge({
//     name : "shreyash",
//     age: 44
// }, {
//     name: "vishal",
//     age:55
// });

// console.log(age );

//PICKS  

type updateProps = Pick<User, 'name'| 'age' | "email">;

// PARTIAL
type updatePropsOptional = Partial<updateProps>

function updateUser(updateProps : updatePropsOptional) {
    // hit the database to update the user
}

//READONLY
const user: Readonly<User> = {
    name :"jhon",
    age : 42
}
// RECORD
type Users = Record<string, number>