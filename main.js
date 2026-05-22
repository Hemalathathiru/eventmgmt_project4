document.addEventListener("DOMContentLoaded", function(){

// Loader fix
window.addEventListener("load", function () {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 1500);
});

// ✅ Form Validation
document.getElementById("myForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let msg = document.getElementById("formMsg");

  if(!name || !email){
    msg.innerText = "Fill all fields ❌";
    msg.style.color = "red";
    return;
  }

  msg.innerText = "Registered ✅";
  msg.style.color = "lightgreen";
});

// 🌐 API Fetch
window.fetchData = async function(){
  let list = document.getElementById("dataList");
  list.innerHTML = "Loading...";

  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    let data = await res.json();

    list.innerHTML = "";
    data.forEach(u => {
      let li = document.createElement("li");
      li.innerText = u.name;
      list.appendChild(li);
    });
  } catch {
    list.innerHTML = "Error loading data";
  }
};

// 🔍 Search Filter
document.getElementById("search").addEventListener("keyup", function(){
  let val = this.value.toLowerCase();
  let items = document.querySelectorAll("#list li");

  items.forEach(i => {
    i.style.display = i.innerText.toLowerCase().includes(val) ? "" : "none";
  });
});

// 🎯 Open Modal (Dynamic)
window.openEvent = function(title, date, location, desc){
  document.getElementById("eventTitle").innerText = title;
  document.getElementById("eventDate").innerText = "📅 " + date;
  document.getElementById("eventLocation").innerText = "📍 " + location;
  document.getElementById("eventDesc").innerText = desc;

  document.getElementById("modal").style.display = "block";
};

// ❌ Close Modal
document.getElementById("closeModal").onclick = function(){
  document.getElementById("modal").style.display = "none";
};

// ❌ Close when clicking outside
window.onclick = function(e){
  let modal = document.getElementById("modal");
  if(e.target === modal){
    modal.style.display = "none";
  }
};

// 📂 File Upload
document.getElementById("fileInput").addEventListener("change", function(e){
  let file = e.target.files[0];
  document.getElementById("fileMsg").innerText =
    file ? "Uploaded: " + file.name : "";
});

// 🔔 Real-time Notification
setInterval(() => {
  document.getElementById("notify").innerText =
    "🔔 " + new Date().toLocaleTimeString();
}, 3000);

// ⏳ Session Timeout
setTimeout(() => {
  alert("Session Expired ⏳");
}, 15000);

});