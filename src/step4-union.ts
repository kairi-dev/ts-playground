type NumOrStr = number|string


function toString(value:string|number):string{
 if(typeof value==="string"){
        return value
    }else{
        return value.toString()
    }
}
console.log(toString(123))
console.log(toString("hello"))

type Status = "idle"|"Loading"|"success"|"error"

const currentStatus:Status = "idle"

function getStatusMessage(status:Status){
    if(status ==="idle"){
        return "待機中です"
    }else if(status==="Loading"){
        return "読み込み中"
    }else if (status==="success"){
        return "完了しました"
    }else{
        return "エラーが発生しました"
    }
}
console.log(getStatusMessage("Loading"))

type NullableName= string|null
const name:NullableName = "aaa"

function greet(name:NullableName){
    if(name===null){
        return "Hell, guest"
    }else{
        return `Hello,${name}`
    }
}

console.log(greet(null))
console.log(greet("kairi"))

type Profile={
    id:number,name:string,age?:number,bio?:string
}
const p1:Profile={id:1,name:"masa"}
const p2:Profile={id:2,name:"tou",age:21}

function describeProfile(name:string,age?:number){
    return age?`${name}(${age}歳)`:`${name}`
}
console.log(describeProfile("kairi"))
console.log(describeProfile("kairi",21))

