// For Of Loop  -  Arrays

const states = ["Maharashra", "Odisha", "Kerala", "Telengana", "Punjab", "Karnataka"]
for (const val of states) {
    console.log(val)
}

const serieA = "AC Milan"
for (const league of serieA) {
    console.log(`Element: ${league}`)
}

// Maps -> Items don't repeat in Maps, they are distinct, so repeated entries don't count.

const map = new Map()
map.set("IND", "India")
map.set("AUS", "Australia")
map.set("ESP", "Spain")
map.set("BRA", "Brasil")
map.set("FRA", "France")
map.set("GER", "Germany")
map.set("ENG", "England")

console.log(map)

for (const key of map) {
    console.log(key)                       // prints key & values together.
}
for (const [key, value] of map) {
    console.log(key, ":- ", value)         // prints key & values separately.
}

// For In Loop  -  Objects

const myObject = {
    'game1' : 'Need For Speed',
    'game2' : 'Project IGI',
    'game3' : 'Road Rash',
    'game4' : 'EAFC',
    'game5' : 'Grand Theft Auto',
    'game6' : 'God Of War',
    'game7' : 'Valorant'
}

console.log(myObject)
// for (const [key, value] of myObject) {
//     console.log(key, ":- ", value)                 // FOR-OF-LOOP does not allow iterations in Objects.
// }

for (const games in myObject) {
    console.log(`${games} is: ${myObject[games]}`)                 // FOR-OF-LOOP does not allow iterations in Objects.
}

const programmingL = ["Cpp", "Java", "JavaScript", "Python", "Ruby"]
for (const key in programmingL) {
    console.log(programmingL[key])
}

// High Order Array Loops

// For Each Loop

const codingLangs = ["Cpp", "Java", "JavaScript", "Python", "Ruby"]
codingLangs.forEach(function(item){              // no function name, cause it's a callback function.
    console.log(item)
})

codingLangs.forEach(function(item, index, arr){              // no function name, cause it's a callback function.
    console.log(item, index, arr)
})

codingLangs.forEach((val)=>{                     // using arrow functions/IIFE.
    console.log(val)
})

function printMe(val) {
    console.log(val)
}
codingLangs.forEach(printMe)

const myCoding = [
    {
        languangeName: "JavaScript",
        languageFileName: "JS"
    },
    {
        languangeName: "Python",
        languageFileName: "PY"
    },
    {
        languangeName: "CPP",
        languageFileName: "C++"
    }
]

myCoding.forEach((item)=>{
    console.log(`${item.languangeName} -> ${item.languageFileName}`)
})

const arsenalSquad = ["Odegaard", "Declan", "Tzolis", "Saka", "Henry", "Ozil"]

const playerValue = arsenalSquad.forEach((ratings) => {
    console.log(ratings)
    return ratings
})

console.log(playerValue)                              // returns "undefined" for - FOREACH

//  FILTER

const myNums = [1,2,3,4,5,6,7,8,9,10]
const fVal = myNums.filter((num) => num > 4)
console.log(fVal)

const fVal = myNums.filter((nums) => {
    // nums > 3                   // return []
    return nums > 3               // explicit function -> mentioning RETURN is mandatory.
})
console.log(fVal)


const football = [
    { player: 'Cristiano Ronaldo', club: 'Al Nassr', position: 'Centre-Forward'},
    { player: 'Rodrygo Goes', club: 'Real Madrid CF', position: 'Left-Winger'},
    { player: 'Cristiano Ronaldo', club: 'Manchester United', position: 'Mid-Fielder'},
    { player: 'Lionel Messi', club: 'Inter Miami CF', position: 'Right-Winger'},
    { player: 'Marc Cucurella', club: 'Real Madrid CF', position: 'Left-Back'},
    { player: 'Luis Diaz', club: 'Bayern Munich', position: 'Left-Winger'},
    { player: 'Dean Huijsen', club: 'Real Madrid CF', position: 'Centre-Back'},
    { player: 'Antonio Nusa', club: 'RB Leipzig', position: 'Left-Winger'},
    { player: 'Endrick', club: 'Real Madrid CF', position: 'Right-Winger'},
    { player: 'Adam Wharton', club: 'Crystal Palace', position: 'Mid-Fielder'},
    { player: 'Carlos Espi', club: 'Real Madrid CF', position: 'Centre-Forward'},
    { player: 'Federico Chiesa', club: 'Liverpool FC', position: 'Left-Winger'},
    { player: 'Jude Bellingham', club: 'Real Madrid CF', position: 'Mid-Fielder'},
    { player: 'Joao Pedro', club: 'Chelsea FC', position: 'Centre-Forward'},
    { player: 'Eduardo Camavinga', club: 'Real Madrid CF', position: 'Mid-Fielder'},
]

const posPlayer = football.filter((pos) => pos.position === "Left-Winger")
console.log(posPlayer)

const clubPlayer = football.filter((pClub) => {return pClub.club === 'Real Madrid CF'})
console.log(clubPlayer)

const dupPlayer = football.filter((pName) => pName.player === 'Cristiano Ronaldo')
console.log(dupPlayer)

// MAP

const myNums = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]

const updatedNums = myNums.map((num) => num + 10)
console.log(updatedNums) 

// CHAINING METHOD
const funNums = myNums.map((num) => num * 100).map((prod) => prod + 10).filter((filNum) => filNum > 863)  // can stack map on map || map on filter
console.log(funNums)

// REDUCE

const regNums = [1,2,3,4,5,6]

const calTotal = regNums.reduce(function (acc, currVal) {
    console.log(`Acc: ${acc} and CurrVal: ${currVal}`)
    return acc + currVal
}, 0)     // 0 => represents the InitialValue the Accumulator takes as it is empty by nature, after that it takes "Acc + CurrVal" as next "Acc" 

// const calTotal = regNums.reduce((acc, currVal) => acc + currVal, 0)           // using arrow functions
console.log(`Acc + CurrVal = ${calTotal}`);

const shoppingCart = [
    {item: "Whey Protien", size: "2.5kgs", price: 4599},
    {item: "Creatine", size: "750mgs", price: 650},
    {item: "Omega-3", size: "60nos", price: 1499},
    {item: "Magnesium", size: "40nos", price: 1299},
]

const cartTotal = shoppingCart.reduce((accumulator, item) => accumulator + item.price, 0)
console.log(`Checkout: ${cartTotal}`);