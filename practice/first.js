let n= prompt("Enter a number:");

let arr= [];
for(let i=1; i<=n; i++){
    arr[i-1]= i;
}
console.log(arr);

const sum= arr.reduce((pre,curr)=>{
    pre+curr,0
});
console.log(sum);

const product= arr.reduce((pre,curr)=>{
    pre*curr,1
});
console.log(product);