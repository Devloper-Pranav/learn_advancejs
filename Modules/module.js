// Example

export default function(){
    console.log("Default Function");
} 


export function demo5(){
    return `Welcome Back!!`;
}

let alert = "Advance ES6 Feature Modules";


function demo(title){
    console.log(`Welcome Back to The ${title}`);
}



function demo1(title){
    return `Welcome Back to The ${title}`
}


// class k sath

class testing{
    constructor(){
        console.log("Constructor Method");
    }
}


// shorthand code


export {alert, demo, demo1, testing};