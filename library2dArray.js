// task 1: multi-dimensional array with movies
let libraryStore = [
    ["Gladiator", "Avatar", "Dune"],
    ["Inception", "Joker", "Memento"],
    ["Interstellar", "Titanic", "Coco"]
];

console.log("Task 1:")
// task 2: Access and log all the elements in the array using bracket notation with numbers.
console.log(libraryStore[0][0]); // Gladiator
console.log(libraryStore[0][1]); // Avatar
console.log(libraryStore[0][2]); // Dune

console.log(libraryStore[1][0]); // Inception
console.log(libraryStore[1][1]); // Joker
console.log(libraryStore[1][2]); // Memento

console.log(libraryStore[2][0]); // Interstellar
console.log(libraryStore[2][1]); // Titanic
console.log(libraryStore[2][2]); // Coco

//Task 3: Access and log all the elements in the array using bracket notation with variables as indices

let row, item;
row = 0; item = 0; console.log(libraryStore[row][item]);
row = 0; item = 1; console.log(libraryStore[row][item]);
row = 0; item = 2; console.log(libraryStore[row][item]);
row = 1; item = 0; console.log(libraryStore[row][item]);
row = 1; item = 1; console.log(libraryStore[row][item]);
row = 1; item = 2; console.log(libraryStore[row][item]);
row = 2; item = 0; console.log(libraryStore[row][item]);
row = 2; item = 1; console.log(libraryStore[row][item]);
row = 2; item = 2; console.log(libraryStore[row][item]);

//Task 4: Write a loop that prints all the items on the second shelf.

console.log("Task 3:")

for(let i = 0; i<libraryStore[1].length; i++){
console.log(libraryStore[1][i]);
}
console.log("All tasks completed! Here’s the final libraryStore:");
console.log(libraryStore);
