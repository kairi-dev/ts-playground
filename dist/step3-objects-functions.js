"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const u1 = {
    id: 1,
    name: "Alice"
};
const u2 = {
    id: 2,
    name: "Bob",
    email: "bob@example.com"
};
const number = [1, 2, 3, 4];
const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob", email: "bob@example.com" }
];
const todolist = [
    { id: 1, title: "mascle", done: true },
    { id: 2, title: "protein", done: false }
];
function gettodo(list) {
    return list.filter(todo => todo.done);
}
const standard = [[135, 35, "akasi"], [125, 25, "anywhere"]];
function display(places) {
    places.forEach((place) => {
        const longitude = place[0];
        const latitude = place[1];
        const memo = place[2];
        console.log(`${memo}:(${latitude},${longitude})`);
    });
}
display(standard);
const sum = (list) => {
    return list.reduce((acc, n) => acc + n, 0);
};
const average = (list) => {
    if (list.length === 0)
        return 0;
    const total = list.reduce((acc, n) => acc + n, 0);
    return total / list.length;
};
function runCalc(calc, list) {
    const result = calc(list);
    console.log(result);
}
runCalc(sum, [10, 20, 30]);
runCalc(average, [10, 20, 30]);
const greet = (name => `Hello,${name}`);
console.log(greet("かいり"));
function getEvenNumber(numbers) {
    return numbers.filter(n => n % 2 === 0);
}
console.log(getEvenNumber([1, 2, 3, 4, 5, 6]));
function labelUsers(users) {
    return users.map((element, index) => {
        const no = index + 1;
        return `${no}.${element}`;
    });
}
console.log(labelUsers(["Alice", "Bob", "Carol"]));
function mapNumbers(numbers, mapper) {
    return numbers.map(mapper);
}
const double = (n => n * 2);
const triple = (n => n * 3);
console.log(mapNumbers([1, 2, 3, 4], double));
console.log(mapNumbers([1, 2, 3, 4], triple));
function filterTodos(todos, predicate) {
    return todos.filter(todo => todo.done);
}
const todos = [
    { id: 1, title: "TS 勉強", done: false },
    { id: 2, title: "筋トレ", done: true },
    { id: 3, title: "掃除", done: true },
];
const isDone = (todo => todo.done);
const idAtLeast2 = (todo => todo.id === 2);
console.log(filterTodos(todos, isDone));
console.log(filterTodos(todos, idAtLeast2));
//# sourceMappingURL=step3-objects-functions.js.map