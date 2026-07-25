const btn = document.getElementById("btn");

btn.addEventListener("click",()=>{
    setInterval(()=>{
        var date = new Date()
        btn.innerHTML=date
    },0)
})