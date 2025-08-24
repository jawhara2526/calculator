// calculator program
 const display = document.getElementById("display")
 const plus = document.getElementById("plus")
 const seven = document.getElementById("seven")
 const eight = document.getElementById("eight")
 const nine = document.getElementById("nine")
 const minus = document.getElementById("minus")
 const four = document.getElementById("four")
 const five = document.getElementById("five")
 const six = document.getElementById("six")
 const multip = document.getElementById("multip")
 const one = document.getElementById("one")
 const two = document.getElementById("two")
 const three = document.getElementById("three")
 const divide = document.getElementById("divide")
 const dot = document.getElementById("dot")
 const equal = document.getElementById("equal")
 const clear= document.getElementById("clear")
 const zero = document.getElementById("zero")
//  console.log (plus, seven,eight,nine,minus,four, five, six,multip, one,two,three,divide,dot,equal,clear,zero)

let value = "";
plus.addEventListener("click",()=>{
    display.innerHTML += "+"

})
seven.addEventListener("click",()=>{
    display.innerHTML += 7

})
eight.addEventListener("click",()=>{
    display.innerHTML += 8

})
nine.addEventListener("click",()=>{
    display.innerHTML += 9

})
minus.addEventListener("click",()=>{
    display.innerHTML += "-"

})
four.addEventListener("click",()=>{
    display.innerHTML += 4

})
five.addEventListener("click",()=>{
    display.innerHTML += 5

})
six.addEventListener("click",()=>{
    display.innerHTML += 6

})
multip.addEventListener("click",()=>{
    display.innerHTML += "*"

})
one.addEventListener("click",()=>{
    display.innerHTML += 1

})
two.addEventListener("click",()=>{
    display.innerHTML += 2

})
three.addEventListener("click",()=>{
    display.innerHTML += 3

})
divide.addEventListener("click",()=>{
    display.innerHTML += "/"

})
dot.addEventListener("click",()=>{
    display.innerHTML += "."

})
equal.addEventListener("click",()=>{
    display.innerHTML += "="

})
clear.addEventListener("click",()=>{
    display.innerHTML += "c"

})
zero.addEventListener("click",()=>{
    display.innerHTML += "0"

})