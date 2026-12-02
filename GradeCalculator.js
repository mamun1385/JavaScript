
let marks = Number(prompt("Enter your marks"));

// Writing conditions here


if(marks>=80 && marks<=100){
    console.log('Your Grade is A+ :'+marks);
}else if(marks>=70 && marks<=79){
    console.log("Your Grade is A :" +marks);
}else if(marks>=60 && marks<=69){
    console.log("Your Grade is A- :" +marks);
}else if(marks>=50 && marks<=59){
    console.log("Your Grade is B :" +marks);
}else if(marks>=40 && marks<=49){
    console.log("Your Grade is C :" +marks);
}else if(marks>=33 && marks<=39){
    console.log("Your Grade is D :" +marks);
}else if(marks>=0 && marks<=32){
    console.log("Your Grade is F :" +marks);
}
else{
    console.log("Invalid Marks");
}
