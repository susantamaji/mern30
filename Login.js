
const email=document.getElementById("email")
const password=document.getElementById("password")
const btn=document.getElementById("btn")


btn.addEventListener("click",(e)=>{
    e.preventDefault()

    const emailValue=email.value
    const passwordValue=password.value

    console.log(emailValue,passwordValue);

    const result=localStorage.getItem("mydb")
    console.log(result);

    // string to Object 
    const res=JSON.parse(result)
    console.log(res);
    
    if(emailValue==res.emailValue && passwordValue==res.passwordValue){
        alert("Login Successfully")
        window.location.href="./Home.html"
    }else{
        alert("Login Fiaild...")
    }
    
    
})