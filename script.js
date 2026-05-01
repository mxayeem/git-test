var numbers = [1, 2, 3, 4, 5, 6];
function sum(n) {
    var summation = 0;

    //summation code goes here 
    for (i = 0; i < numbers.length; i++) { summation += numbers[i]; }
    console.log("Hello world again");
    console.log("Hello world 3rd time");
    console.log("Hello world 4th time");
    return summation
}

console.log(sum(numbers));