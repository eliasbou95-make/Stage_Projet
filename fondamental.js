<<<<<<< HEAD
// exercice 1 
function isEven(n){
    if  (n % 2) {
        return false;
    } else {
        return true;
    }
}

console.log(isEven(5));

//exercice 2 
function maxi(a,b){
    if (a>b){
        return a
    } else {
        return b
    }

}

console.log(maxi(5,6))

//exercice 3
function max3(a,b,c){
    if (a>b>c) {
        return a
    } else if (a>c>b) {
        return a
    } else if (b>c>a) {
        return b
    } else if (b>a>c) {
        return b
    } else if (c>a>b){
        return c
    } else{
        return c
    }
        
}

console.log(max3(1,2,3))
console.log(max3(3,2,1))
console.log(max3(1,3,2))

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// exercice 4
function convert(n) {
    return (n*9/5)+32
}

console.log (convert(0))

//exercice 5
function age(n) {
    if (n < 13) {
        return "child"
    } else if (n<18) {
        return "teen"

    } else if (n<65) {
        return "adult"
    } else {
        return "senior"
    }
}

console.log(age(76))
console.log(age(76))*6

// exercice 6
for (let a=0 ;a<=20; a++) {
    if (a%2 === 0){
        console.log(a)
    }
}

// exercie 7
    //for(let i=0; i<5 ; i+(i+1)) {
       // console.log("a"+ i)
   // }

// exercice 8
// si divisible par 3 afficher Fizz , si par 5 afficher Buzz ,si divisible par les deux afficher FizzBuzz

function FizzBuzz(n) {
    if (n%3 === 0){
        return "Fizz"
    } else if (n%5 === 0) {
        return "Buzz"
    } else if (n%5 === 0 && n%3 === 0) {
        return FizzBuzz
    }
    
    }
    
console.log(FizzBuzz(5))

// exercice 9
function voyelle(str) {
    let n=0
    for (let i=0 ; i<str.length; i++){
        if ((str[i]=="a" || str[i]=="e" || str[i]=="i" || str[i]=="o" || str[i]=="u" || str[i]=="y" )) {
            n=n+1
        }

    }
    return n       
}

console.log(voyelle("aaaaa"))

// exercice 10
function reverse(str){
    let str_f=""
    for (let i=str.length - 1 ;i>=0; i--){
        str_f += str[i]
    }
    return str_f
}

console.log(reverse("abcd"))

// exercice 11 
function A_Ou_Pas(str){
    for (let i=0 ; i<str.length; i++){
        if(str[i] == "a"){
            return true
        }
    }
    return false 
}

console.log(A_Ou_Pas("aaaa"))
console.log(A_Ou_Pas("bbbb"))

//exercice 12
function capitalize(str){
    let new_str=""
    let first_letter=str[0].toUpperCase()
    for(let i = 1 ; i< str.length ; i++){
        new_str += first_letter + str[i]

    }
    return new_str

}

// exercice 13
function maxi_A(tab){
    let n=0
    for( let i=0 ; i<tab.length ; i++){
        if (tab[i+1]>tab[i]) {
            n=tab[i+1]
        } 
    }
    return n
}


console.log(maxi_A([1,2,6,2]))

// exercice 14
function avrg(tab){
    let n=0
    for(let i=0; i<tab.length ; i++){
        n += tab[i]
        console.log(n)
    }
    return n/tab.length
}

console.log(avrg([1,2,3,4]))

// exercice 15
function nb_7(tab){
    let n=0
    for (let i=0 ; i<tab.length ; i++){
        if (tab[i] == 7) {
            n += 1
        }
    } return n
}

console.log(nb_7([1,2,3,7,7,7]))

// exercice 16
function positif(tab){
    let pos = []
    for (let i=0 ; i<tab.length ; i++){
        if (tab[i]>=0) {
            pos.push(tab[i])
        }
    }
    return pos
}

console.log(positif([-1,-2,-3,0,12]))

// exercice 17 
function factorial(n){
    fact=1
    for (let i=1 ; i<= n ; i++){
        fact = i *fact
    }
    return fact

}

console.log(factorial(3))

// exercice 18
class personne {
    constructor (name,age) {
        this.name = name
        this.age = age
    }
}

function Greet(personne){
    return("Hi " + personne.name + "you have " + personne.age)
}

const Elias = new personne ( "elias" ,19)
const AAAA = new personne ("AAAA", 24)
console.log (Greet(Elias))

// exercice 19 Given an array of person objects, print each one's greeting.*
function Greet_array(tab){
    n=[]
    for( let i = 0 ; i<tab.length ; i++){
        n.push(Greet(tab[i]))
    }
    return n    
}

console.log(Greet_array([Elias,AAAA]))

//exercice 20
function isPrime(n){
    if (n%n == 0 && n%1 == 0) {
        return true
    } 
    return false 
}
console.log(isPrime(2))

console.log(capitalize("abaaaa"))
=======
// exercice 1 
function isEven(n){
    if  (n % 2) {
        return false;
    } else {
        return true;
    }
}

console.log(isEven(5));

//exercice 2 
function maxi(a,b){
    if (a>b){
        return a
    } else {
        return b
    }

}

console.log(maxi(5,6))

//exercice 3
function max3(a,b,c){
    if (a>b>c) {
        return a
    } else if (a>c>b) {
        return a
    } else if (b>c>a) {
        return b
    } else if (b>a>c) {
        return b
    } else if (c>a>b){
        return c
    } else{
        return c
    }
        
}

console.log(max3(1,2,3))
console.log(max3(3,2,1))
console.log(max3(1,3,2))

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// exercice 4
function convert(n) {
    return (n*9/5)+32
}

console.log (convert(0))

//exercice 5
function age(n) {
    if (n < 13) {
        return "child"
    } else if (n<18) {
        return "teen"

    } else if (n<65) {
        return "adult"
    } else {
        return "senior"
    }
}

console.log(age(76))
console.log(age(76))*6

// exercice 6
for (let a=0 ;a<=20; a++) {
    if (a%2 === 0){
        console.log(a)
    }
}

// exercie 7
    //for(let i=0; i<5 ; i+(i+1)) {
       // console.log("a"+ i)
   // }

// exercice 8
// si divisible par 3 afficher Fizz , si par 5 afficher Buzz ,si divisible par les deux afficher FizzBuzz

function FizzBuzz(n) {
    if (n%3 === 0){
        return "Fizz"
    } else if (n%5 === 0) {
        return "Buzz"
    } else if (n%5 === 0 && n%3 === 0) {
        return FizzBuzz
    }
    
    }
    
console.log(FizzBuzz(5))

// exercice 9
function voyelle(str) {
    let n=0
    for (let i=0 ; i<str.length; i++){
        if ((str[i]=="a" || str[i]=="e" || str[i]=="i" || str[i]=="o" || str[i]=="u" || str[i]=="y" )) {
            n=n+1
        }

    }
    return n       
}

console.log(voyelle("aaaaa"))

// exercice 10
function reverse(str){
    let str_f=""
    for (let i=str.length - 1 ;i>=0; i--){
        str_f += str[i]
    }
    return str_f
}

console.log(reverse("abcd"))

// exercice 11 
function A_Ou_Pas(str){
    for (let i=0 ; i<str.length; i++){
        if(str[i] == "a"){
            return true
        }
    }
    return false 
}

console.log(A_Ou_Pas("aaaa"))
console.log(A_Ou_Pas("bbbb"))

//exercice 12
function capitalize(str){
    let new_str=""
    let first_letter=str[0].toUpperCase()
    for(let i = 1 ; i< str.length ; i++){
        new_str += first_letter + str[i]

    }
    return new_str

}

// exercice 13
function maxi_A(tab){
    let n=0
    for( let i=0 ; i<tab.length ; i++){
        if (tab[i+1]>tab[i]) {
            n=tab[i+1]
        } 
    }
    return n
}


console.log(maxi_A([1,2,6,2]))

// exercice 14
function avrg(tab){
    let n=0
    for(let i=0; i<tab.length ; i++){
        n += tab[i]
        console.log(n)
    }
    return n/tab.length
}

console.log(avrg([1,2,3,4]))

// exercice 15
function nb_7(tab){
    let n=0
    for (let i=0 ; i<tab.length ; i++){
        if (tab[i] == 7) {
            n += 1
        }
    } return n
}

console.log(nb_7([1,2,3,7,7,7]))

// exercice 16
function positif(tab){
    let pos = []
    for (let i=0 ; i<tab.length ; i++){
        if (tab[i]>=0) {
            pos.push(tab[i])
        }
    }
    return pos
}

console.log(positif([-1,-2,-3,0,12]))

// exercice 17 
function factorial(n){
    fact=1
    for (let i=1 ; i<= n ; i++){
        fact = i *fact
    }
    return fact

}

console.log(factorial(3))

// exercice 18
class personne {
    constructor (name,age) {
        this.name = name
        this.age = age
    }
}

function Greet(personne){
    return("Hi " + personne.name + "you have " + personne.age)
}

const Elias = new personne ( "elias" ,19)
const AAAA = new personne ("AAAA", 24)
console.log (Greet(Elias))

// exercice 19 Given an array of person objects, print each one's greeting.*
function Greet_array(tab){
    n=[]
    for( let i = 0 ; i<tab.length ; i++){
        n.push(Greet(tab[i]))
    }
    return n    
}

console.log(Greet_array([Elias,AAAA]))

//exercice 20
function isPrime(n){
    if (n%n == 0 && n%1 == 0) {
        return true
    } 
    return false 
}
console.log(isPrime(2))

console.log(capitalize("abaaaa"))
>>>>>>> 4dfe6cd471c466381fd78f90eb438d304910449c
