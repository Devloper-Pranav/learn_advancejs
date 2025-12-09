// import { alert, demo, demo1, testing as pranav } from "./module.js";

// shorthand code
import * as access from "./module.js";
import {default as fun} from "./module.js";
import { demo5 } from "./flyover.js";

console.log(access.alert);

access.demo("CodeITSolutionhub");

console.log(access.demo1("Pranav Kumar"));

// class k sath
// let a = new access.pranav();
let a = new access.testing();


console.log(fun());

console.log(demo5());