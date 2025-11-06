
const userId = localStorage.getItem("user_id");

if (!userId) {
  alert("Please login first!");
  window.location.href = "/login";
}
console.log("haii");




async function fetchdata(){
 
  
    const res=await fetch(`http://localhost:3003/getprofile?id=${userId}`)
    console.log(res);
    
    const data=await res.json()
    console.log(data);



if (data) {
  document.getElementById("name").innerText = data.name;
  document.getElementById("email").innerText = "Email: " +data.email;
  document.getElementById("place").innerText = "Place: " + data.place;
  document.getElementById("age").innerText = "Age: " + data.age;
  document.getElementById("img").src=data.img
}



}


fetchdata()
