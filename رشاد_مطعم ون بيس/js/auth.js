// auth.js
document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = this.name.value, email = this.email.value, pass = this.password.value;
  localStorage.setItem("user", JSON.stringify({name,email,pass}));
  alert("تم تسجيل الحساب بنجاح!");
});

document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();
  const email = this.email.value, pass = this.password.value;
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  if(user.email === email && user.pass === pass){
    alert("مرحباً " + user.name);
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
  }else{
    alert("البيانات غير صحيحة!");
  }
});
