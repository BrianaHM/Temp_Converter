var number= []
function firstn(){
do {
    var name=prompt ("What is your first name?");    
}while (name==null || name.length < 1) 
   
 
        alert( "Your name is "+name)
        alert("Hi "+name)
        return name
     } 
function ask(n,t, Celsius, Farenheit){

  do {
             var system = prompt (n+ " would you like to convert Farenheit to Celsius  (1) or Celsius to Farenheit (2)? to exit sesssion press 3.");
         }while (system==null || system.length < 1 || system != 1 && system != 2 && system != 3) 
         console.log(system);
  if (system == 1){
       alert(n+" "+t+" degrees Farenheit equals " + Celsius + " degrees Celsius")
  }
  else if (system == 2){
      alert(n+" "+t+" degrees Celsius equals " + Farenheit+ " degrees Farenheit")
  }

    else if (system=="3"){
             alert ("Session terminated. Thank you for using and have a great day.");
         }
 
  }
         

function celsius(temp){
    var ice = number[0]
    console.log(ice)
    console.log(typeof ice)
    var t= +ice * 1
    console.log(typeof t)
    console.log(t)
     var Celsius= ((t-32)* 5)/9
     console.log(Celsius)
     return Celsius
     console.log(number)
        
}
function farenheit(temp){
     var ice = number[0]
    var t= +ice *1
    
    var Farenheit= ((t*9)/5)+32 
   return Farenheit   
   
      
}
function ask2(name){
    do {
                 var temp = prompt ("What is the tempature?");
             } while((temp != "e") && (isNaN(temp) == true) )
             
             number.push(temp)
             return temp
             
             console.log(number)
}

ask(firstn(),ask2(), celsius(number[0]),farenheit(number[0]))
