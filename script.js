function parseResume(){

const file=document.getElementById("resumeFile").files[0];

if(!file){
alert("Please upload a resume.");
return;
}

const reader=new FileReader();

reader.onload=function(e){

const text=e.target.result;

const email=text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
const phone=text.match(/\d{10}/);

document.getElementById("email").innerText=email?email[0]:"Not Found";
document.getElementById("phone").innerText=phone?phone[0]:"Not Found";

const lines=text.split("\n");
document.getElementById("name").innerText=lines[0];

const skills=["HTML","CSS","JavaScript","Python","Java","C","C++","SQL","React"];

let found=[];

skills.forEach(skill=>{
if(text.toLowerCase().includes(skill.toLowerCase())){
found.push(skill);
}
});

document.getElementById("skills").innerText=found.join(", ");

};

reader.readAsText(file);

}
