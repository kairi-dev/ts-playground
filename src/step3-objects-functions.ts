type User={
    id:number
    name:string
    email?:string //あってもなくてもいいプロパティ
}
const u1:User={
    id:1,
    name:"Alice"
}
const u2:User={
    id:2,
    name:"Bob",
    email:"bob@example.com"
}

const number:number[]=[1,2,3,4]
const users:User[]=[
    {id:1,name:"Alice"},
    {id:2, name:"Bob", email:"bob@example.com"}
]
//課題１
type Todo={
    id:number
    title:string
    done:boolean
}

const todolist:Todo[] =[
    {id:1, title:"mascle", done:true},
    {id:2, title:"protein", done:false}
]

function gettodo(list:Todo[]):Todo[]{
    return list.filter(todo=>todo.done)
}
//課題２
type LocationLog = [number,number,string]
const standard:LocationLog[] = [[135,35,"akasi"],[125,25,"anywhere"]]
 
function display(places:LocationLog[]){
    places.forEach((place) => {
        const longitude=place[0]
        const latitude =place[1]
        const memo     = place[2]
        console.log(`${memo}:(${latitude},${longitude})`)
    });
}
display(standard)
//課題３
// 1. number[] を受け取って number を返す関数の型 ScoreCalculator を定義する

// 2. ScoreCalculator を使って：
//    - 平均値を返す関数
//    - 合計値を返す関数
//    の2つを書いてみる

// 3. ScoreCalculator と number[] を受け取って
//    計算結果を console.log する関数 runCalc を書く
type ScoreCalculator=(list:number[])=>number

const sum:ScoreCalculator =(list)=>{
    return list.reduce((acc,n)=>acc+n,0)
}
const average:ScoreCalculator=(list)=>{
    if(list.length===0) return 0
    const total=list.reduce((acc,n)=>acc+n,0)
    return total/list.length
}

function runCalc(calc:ScoreCalculator,list:number[]):void{
    const result = calc(list)
    console.log(result)
}

runCalc(sum,[10,20,30])
runCalc(average,[10,20,30])


type Greet=(name:string)=>string
const greet:Greet=(name=>`Hello,${name}`)
console.log(greet("かいり"))

function getEvenNumber(numbers:number[]):number[]{
    return numbers.filter(n=>n%2===0)
}
console.log(getEvenNumber([1,2,3,4,5,6]))

function labelUsers(users:string[]):string[]{
    return users.map((element,index)=>{
        const no = index+1
        return `${no}.${element}`
    })
}

console.log(labelUsers(["Alice","Bob","Carol"]))

type NumMapper = (n:number)=>number
function mapNumbers(numbers:number[],mapper:NumMapper):number[]{
    return numbers.map(mapper)
}

const double:NumMapper = (n=>n*2)
const triple:NumMapper = (n=>n*3)

console.log(mapNumbers([1,2,3,4],double))
console.log(mapNumbers([1,2,3,4],triple))

type TodoPredicate=(todo:Todo)=>boolean
function filterTodos(todos:Todo[],predicate:TodoPredicate):Todo[]{
    return todos.filter(todo=>todo.done)
}
const todos: Todo[] = [
  { id: 1, title: "TS 勉強", done: false },
  { id: 2, title: "筋トレ", done: true },
  { id: 3, title: "掃除", done: true },
]

const isDone:TodoPredicate=(todo=>todo.done)
const idAtLeast2: TodoPredicate=(todo=>todo.id===2)


console.log(filterTodos(todos, isDone))
console.log(filterTodos(todos, idAtLeast2))