// const firstObject = {
    // name : 'Alisher',
    // age : 15,
    // 'registration date' : '2024-06-17'
// }
// console.log(firstObject.name);

// console.log(firstObject.age);

// console.log(firstObject['registration date']);

// const user = {}

// user.name = 'Ali';
// user.age = 14;
// user['registration-date'] = '2024-06-17';
// console.log(user.name);
// console.log(user.age);

// delete user.age;
// console.log(user.age);


// const user1 = 'alisher'
// const user2 = 'alimov'

// const allUsers = {
//     user1,
//     user2
// }
// console.log(allUsers);

// const user3 = {
//     name : 'bomb',
//     age : 10
// }
// console.log('age' in user3);
// console.log('name' in user3);

const user4 = {
    name : 'bomb',
    age : 10
}
for (let key in user4) {
    console.log(key);
    console.log(user4[key]);
}
