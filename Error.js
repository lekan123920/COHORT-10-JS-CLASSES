try{

    let results = 10 / 0;
    console.log(results);
    undefinedfunfion()
    console.log("This line will NOT run.");
} catch(error) {

    console.log("An error occured: " + error.message);
}

console.log("The program continues here.");