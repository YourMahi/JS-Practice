// var num1=20;
// var num2=10;

//  var result=num1<num2;
//  alert(result);

//  var z=10.7837846834634;
//  console.log(z.toFixed(3));


// var num1=12.87867676;
// console.log(num1.toPrecision(3))

// var firstName="aual";
// var lastname=" mahi";

// var fullName=firstName+lastname;
// document.write("my full name is " + fullName);


// var country ="bangladesh";

// var lengthOf=country.length;
// document.write(lengthOf);

// var user_name=prompt("enter your name: ")
// alert(user_name.toUpperCase);


// var num1 = prompt("enter your 1st number ");
// var num2= prompt("enter your 2nd number ");

// var number1=parseInt(num1);
// var number2=parseInt(num2);

// console.log("addition is "+number1+number2);




// var input1=prompt("enter your fast number :" );
// var input2=prompt("enter your second number :");
// var input3=prompt("enter your thread number :");
// var input4=prompt("enter your fourth number :");

//  var aver=(input1+input2+input3+input4)/4;

// console.log("your average number is :"+aver);



// var a=10,b=20,temp;
// document.write("a is :"+a,"and b is :"+b);

// temp=a;
// b=temp;

// document.write("a is :"+temp,"and b is :"+b);

// write a javascript program a=30,b=40
//  after program a=40,b=30;

//  var a=30,b=40;
// // a=a+b; //70
// b=a-b; // 30
// a=a-b; 
// document.write( a ,b);


// positive nagative 



// var number=prompt("enter any number " );
// if( number>=33)
// {
//   console.log("your are passsed ");
// }
// else if (number>33 && number<50)
// {

//   console.log( "tumi passs and 50  er moddhe peyecho ");

// }

// else if (numner<33)
// {
//     console.log("you are fail ");
// }

// else if (number>50)
// {
//     console.log("you archive latter mark ");
// }

// else{
//     console.log("nop number ");
// }


// var input=prompt("Enter any english key ");

// switch(input){
//      case "a":
//      document.write("vowel latter"); 
//      break;   

//      case "e":
//      document.write("vowel latter"); 
//      break;   
   

//      case "i":
//      document.write("vowel latter");
//      break;   
    

//      case "o":
//      document.write("vowel latter"); 
//      break;   
   

//      case "u":
//      document.write("vowel latter"); 
//      break;   
 
     
//      default:
//         document.write("consonent latter ");
// }



// var chose_operation=prompt ("enter your operation +-*/");


// var num1=parseInt(prompt("enter number 1"));
// var num2=parseInt(prompt("enter number 1"))

// var result;

// switch(chose_operation)
// {

//     case "+"
//     result=num1+num2;
// }

// for(var i=0;i<=10;i++)
// {
//  document.write("<br>"+"hello bangladesh "+i);
// }


// for(var i=10;i>0;i--)
// {
// document.write(" "+i);

// }


// var total=0;
// for(i=0;i<=5;i++)
// {
//  total+=i;
// }
// document.write(total );



// for( var i=0;i<=20;i++)
// {
//   if(i%2==0)
//   {
//     document.write(i+"even number <br>")
//   }
    
// }

// function mahi()
// {

//   num1=60;
//   num2=60;
//   result=num1+num2;
//   document.write(result+"<br>")
// }
// mahi();
// mahi();
// mahi();

// function niddle(first,second)
// {
//    var result=first+second;
//  document.write("the result is :"+result+"<br>")
// }
// niddle(45,45);
// niddle(45,47);
// niddle(45,7);



// array concat 


// var number1=[45,6,6,78,8];
// var number2=[768873,876,987];

// var con=number1.concat(number2);
// document.write(con);



// var student_name=[100]
// for(i=0;i<=5;i++)
// {
//   =prompt("enter student name :"+i);
//  document.write(student_name);
// }

// function Onlight(){

// document.getElementById("image").src="on.jpeg"
// }

// function offlighht(){

//     document.getElementById("image").src="off.jpeg"

// }

// function clicked(){

// document.getElementById("text").classList.add("cssscolors");
// }

 
// window.addEventListener("load",function(){

// console.log("okey");

// })

// var user_info={
// username :"hello ",
// age :67,
// country :"bangladesh",

// }
// document.write(user_info)

var data=require('./index.json');
console.log(data.person);