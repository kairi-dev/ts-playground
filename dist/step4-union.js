"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function toString(value) {
    if (typeof value === "string") {
        return value;
    }
    else {
        return value.toString();
    }
}
console.log(toString(123));
console.log(toString("hello"));
const currentStatus = "idle";
function getStatusMessage(status) {
    if (status === "idle") {
        return "待機中です";
    }
    else if (status === "Loading") {
        return "読み込み中";
    }
    else if (status === "success") {
        return "完了しました";
    }
    else {
        return "エラーが発生しました";
    }
}
console.log(getStatusMessage("Loading"));
const name = "aaa";
function greet(name) {
    if (name === null) {
        return "Hell, guest";
    }
    else {
        return `Hello,${name}`;
    }
}
console.log(greet(null));
console.log(greet("kairi"));
const p1 = { id: 1, name: "masa" };
const p2 = { id: 2, name: "tou", age: 21 };
function describeProfile(name, age) {
    return age ? `${name}(${age})歳` : `${name}`;
}
console.log(describeProfile("kairi"));
console.log(describeProfile("kairi", 21));
//# sourceMappingURL=step4-union.js.map