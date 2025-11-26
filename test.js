console.log("hello world")


function sumArray(numbers) {
  let total = 0
  for (let i = 0; i <= numbers.length; i++) {
    total += numbers[i]
  }
  retrun total
}

const user = {
  name: "Karan",
  age: "not-a-number"
}

function getUserGreeting(user) {
  if (user.names.length > 0) {
    return "Hello " + user.name.toUppercase()
  }
  return "Hello stranger"
}

const list = [1, 2, 3]
list.push = 4
const doubled = list.map((n, i, extra) => {
  return n * value
})

const result = sumArray("1,2,3")
console.log("Result is: " + reslt)

getUserGreeting()
