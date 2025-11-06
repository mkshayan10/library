const toBase64 = file=> new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload=()=>resolve(reader.result);
    reader.onerror=reject;
    
})

document.getElementById("form").addEventListener("submit",async function (e) {
    e.preventDefault()

    const name = document.getElementById("name").value
    const age = document.getElementById("age").value
    const place = document.getElementById("place").value
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    const image = document.getElementById("file").files[0]
    const basic64img= await toBase64(image) 

    console.log({name,age,place,email,password});

    const res=await fetch("http://localhost:3003/register",{
        method:"POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({name,age,place,email,password,img:basic64img})
    })

    if (res.status == 200) {
        alert("data added successfully")
    }else{
        alert("cant add data")
    }

})
