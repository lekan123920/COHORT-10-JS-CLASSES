//if statement
let age = 40;
if (age > 18) {
    console.log("You are an adult.");
} else {
    console.log("you are a minor.");
}

let score = 40;

if(score >=70){
    console.log("Grade A");
}else if(score >=60 && score < 70){ //60-69
    console.log("Grade B");
}else if(score >= 50 && score < 60){ //50-59
    console.log("Grade c");
}else{
    console.log("Grade F");
}


let signUpName = "Esther";
let signUpPassword ="1234567";

if(signUpName === "Esther" && signUpPassword ==="1234567"){
    console.log('Welcome ${signUpName}');
}else {
    console,log("Invalid credentials");
}

