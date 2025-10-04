let userInput=document.querySelector("#data")
// userInput.max= new Date().toISOString().split("T")[0];

let dateTime=new Date();
let bothSec= dateTime.toISOString();
let split=bothSec.split("T");
userInput.max=split[0];

let generateBtn=document.querySelector(".btn")

generateBtn.addEventListener("click",calculateAge)

function calculateAge(){
    let birthdate=new Date(userInput.value);

    let d1=birthdate.getDate();
    let m1=birthdate.getMonth()+1;
    let y1=birthdate.getFullYear();

    let today=new Date();

    let d2= today.getDate();
    let m2=today.getMonth()+1;
    let y2=today.getFullYear();

    
    let d3,m3,y3;

    y3=y2-y1;
    console.log(y3)

    if(m2>=m1){
        m3=m2-m1
        console.log(m3)
    }else{
        y3--;
        m3=12+m2-m1
        console.log(m3)

    }

    if(d2>=d1){
        d3=d2-d1;
    }else{
      m3--
      d3=getExactDate(y1,m1)+d2-d1
    }


    

}

function getExactDate(year,month){
    return new Date(year,month,0).getDate();
}