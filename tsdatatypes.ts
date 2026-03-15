//number, string, boolean, null, undefined, symbol
let p:boolean=true;
console.log(p);

let q:(undefined|number);
console.log(typeof q);
q=10;
console.log(typeof q);

//Symbol
const productExpiry=Symbol();
interface productData{
productnm:String,
productPrice: number,
[productExpiry]:number    
}
let mobile:productData={
    productnm:"mobile",
    productPrice:123120,
    [productExpiry]:2028
}
console.log(mobile);
//------------------
//Array
let fruitNPrices:(string|number)[]=["mango",70, 'banana','50'];
console.log(fruitNPrices);
fruitNPrices.push("guava",40);
console.log(fruitNPrices);

//tuple
let address:[string, string, number]=["manpada","thane",400601];
console.log(address);

//interface
interface myEmp{
    empNm:String,
    empSal: number
}
let pData:myEmp={
    empNm:"Prashant",
    empSal:2900000
}
console.log(pData);

//function
function sampleEmp(empNm:String, empExp:number):void{
    console.log(`Employee name is: ${empNm}`);
    console.log(`Employee experiance: ${empExp}`);
    console.log("Application launched successfully!"); 
}

function addition(firstNum:number, seondNum:number):number{
    return firstNum+ seondNum;
}
console.log(sampleEmp("tushar", 12));
console.log(addition(5,10));

//map
let cityZipMapping:Map<String, number>=new Map();
cityZipMapping.set("Thane",400601);
cityZipMapping.set("pune",123);
cityZipMapping.set("PCMC",456);
console.log(cityZipMapping);
cityZipMapping.delete("PCMC");
console.log(cityZipMapping);

//set
let hotelPriceTrend: Set<number>=new Set();
hotelPriceTrend.add(123);
hotelPriceTrend.add(234);
hotelPriceTrend.add(456);
console.log(hotelPriceTrend);
hotelPriceTrend.delete(234);
console.log(hotelPriceTrend);

//any
let vaue:any;
vaue=10;
console.log(vaue);
vaue="Thane";
console.log(vaue);
vaue=null;
console.log(vaue);

let temp:number=25.5;
console.log(`Temperature of city is: ${temp}`);

let mailto:string="john.doe@example.com";
console.log(`To email id is: ${mailto}`);