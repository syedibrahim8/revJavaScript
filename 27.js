// export file

function add(a,b){
    return a + b;
}

function sub(x,y){
    return x - y;
}

// to pass one function or to export one function
// export default add;
export default add;
export {add, sub}