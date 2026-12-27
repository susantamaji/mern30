const name=document.getElementById("name")
const email=document.getElementById("email")
const password=document.getElementById("password")
const btn=document.getElementById("btn")


btn.addEventListener("click",(e)=>{
    e.preventDefault()
    const nameValue=name.value
    const emailValue=email.value
    const passwordValue=password.value
    console.log(nameValue,emailValue,passwordValue);

    // merge --
    const result={nameValue,emailValue,passwordValue}
    console.log(result);

    // object to string ---
    const res=JSON.stringify(result)
    
    console.log(res);
    
    localStorage.setItem("mydb",res)

    window.location.href="./Login.html"
    
})