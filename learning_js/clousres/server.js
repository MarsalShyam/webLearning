console.log("ram")
// x(function a(){
//     console.log("ram");
// });

let x=function a(){
    console.log("Function call in variable");
}
x();

let y=()=>{
    console.log("arrow function");
}
y();

function w(){
    var b=3;
    function v(){
        console.log("returning function from function"+b);
    }
    return v;
}
w();