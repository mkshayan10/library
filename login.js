
document.getElementById("login").addEventListener("submit",async function (e) {
    e.preventDefault()

    
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    console.log({email,password});

    const res=await fetch("http://localhost:3003/loginpage",{
        method:"POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({email,password})
    })
    const data=await res.json()
    if (res.status == 200) {
         console.log(data);
         localStorage.setItem("user_id",data)
         window.location.href="/bookstore"
         
        alert("data added successfully")
       
        
    }else{
        alert("cant add data")
    }

})