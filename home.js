const btn = document.getElementById("btn")
const names = document.getElementById("name")


const result = localStorage.getItem("mydb")
const res = JSON.parse(result)
console.log(result);
names.innerText = res.nameValue


btn.addEventListener("click", () => {
    localStorage.clear("mydb")
    window.location.href = "./index.html"
})