//number
let x=10;
console.log(x);
//string
let myname="prashant";
console.log(myname);
//boolean
let passstatus=true;
console.log(typeof(passstatus));

//null
let b=null;
console.log(typeof b);

//undefined
let a;
console.log(typeof(a));

//symbol
let price=Symbol();
let productdetails={
    productnm:"lava",
    pdocuttype:"mobile",
    [price]:'1234'
}
console.log(productdetails);

//Non-premitive datatypes
//object
let empDataObject={
    empName: "prashant",
    empNo:123,
    empSal:2900000,
    empNo:345,
    empAdd:{
        add1:"manpada",
        add2:"bhawani navigator",
        zip: 400603
    }
}
console.log(empDataObject);

//array
let fruitsPrices=["apple",12,"banana",10];
console.log(fruitsPrices);
console.log(fruitsPrices[2]);

//function
function studentData(studentNm, std){
console.log(`Student name is ${studentNm}`);
console.log(`Student standard is: ${std}`);
}
console.log(studentData("prashant",10));

//date

//map
let studentDetails=new Map();
studentDetails.set("name","Prashant"),
studentDetails.set(1,"standard"),
console.log(studentDetails);
studentDetails.delete("name","Prashant");
console.log(studentDetails);

//set
let setData=new Set();
setData.add("ashok");
setData.add(1);
setData.add("Vishal");
console.log(setData);
setData.delete(1);
console.log(setData);

