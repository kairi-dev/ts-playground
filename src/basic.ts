const message:string = "Hello Typescript"
function shout(text:string):string{
    return text.toUpperCase();
}

console.log(shout(message));