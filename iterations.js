// for loop

for (let i = 0; i <= 17; i++) {
    const element = i;
    if(element == 5){
        console.log("Jude Belligoall, alieeeeee")
    }
    if(element == 7) {
        console.log("Siuuuuuuuuuu")
    }
    if(element == 10) {
        console.log("Ankara Messi, Ankara messi, goal, goal, goal")
    }
    if(element == 11) {
        console.log("Paradu No Bailo, nu Bailo")
    }
    console.log(element)
}

for (let i = 0; i <= 10; i++) {
    console.log(`Outer Loop: ${i}`)
    for (let j = 0; j <= 10; j++) {
        console.log(`Inner Loop: ${j} and Inner Loop: ${i}`)
    }
}

for (let i = 1; i <= 10; i++) {
    console.log(`Outer Loop: ${i}`)
    for (let j = 1; j <= 20; j++) {
        console.log(`${i} * ${j} = ${i*j}`)              // multiplication table.
    }
}

let myArray = ["Chicharito", "Mandzukic", "Bojan"]
console.log(myArray.length)
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element)
}

// Break & Continue.

for (let index = 1; index <= 20; index++) {
    if(index == 5) {
        console.log("BelliGOALLL")
        break
    }
    console.log(`Value of i is: ${index}`)    
}

for (let index = 1; index <= 20; index++) {
    if(index == 5) {
        console.log("BelliGOALLL: 5")
        continue
    }
    if(index == 7) {
        console.log("Siuuuuuuuuu: 7")
        continue
    }
    if(index == 10) {
        console.log("Messssssi: 10")
        continue
    }
    if(index == 11) {
        console.log("Neyyymarrr: 11")
        continue
    }
    if(index == 19) {
        console.log("Del Pieroo: 19")
        continue
    }
    console.log(`Value of i is: ${index}`)    
}

// While & Do-While Loops

let index = 0
while (index <= 20) {
    console.log(`Value of index is ${index}`)
    index += 3                        // index = index + 3
}

let myArray = ['batamn', 'flash', 'superman', 'ironman', 'hulk', 'spiderman']
let arr = 0
while(arr < myArray.length) {
    console.log(`Superheroes in the array are ${myArray[arr]}`)
    arr++                     // arr += 1, arr = arr + 1
}

let goals = 0
do {
    console.log(`Goals: ${goals}`)
    goals++
} while (goals <= 30);