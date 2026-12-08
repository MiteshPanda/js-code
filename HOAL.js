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