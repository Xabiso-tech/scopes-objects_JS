// TODO: Create a global variable called globalCount 
var globalCount = 4;

// TODO: Create a function that demonstrates local scope 
function demonstrateLocalScope() {
    const localCOUNT = 10;
     console.log(localCOUNT);
}

demonstrateLocalScope();

// TODO: Create a function that tries to modify both variables 
function modifyCounts() {
    globalCount += 1;
        //localCOUNT += 1; // This would cause an error because localCOUNT is not defined in this scope
}

modifyCounts();
console.log(globalCount);
//console.log(localCOUNT); // This would cause an error because localCOUNT is not defined in this scope

// TODO: Create a Student constructor function 
function Student(name, age) {
    this.name = name;
    this.age = age;
}

// TODO: Create several student instances 
var student1 = new Student("Xabiso", 23);
var student2 = new Student("Phumzile", 26);

// TODO: Create an object literal with nested properties
var student3 = {
    name: "Xabiso",
    age: 23,
    address: {
        street: "123 Main St",
        city: "Cape Town",
        country: "South Africa"
    }
};
console.log(student3);
