
// function func(){
// var email = document.getElementById("username").value;
// var password = document.getElementById("pass").value;

// if(email == "salil@1234.com" && password == "123456")
// {
//     alert("successfully entered");
//     windows.location.assign("enter login file when it created")
// }
// else{
//     alert("invalid details")
// }
// }



function func() {
  var email = document.getElementById("username").value.trim();
  var password = document.getElementById("pass").value.trim();

  if (email === "" || password === "") {
    alert("Both email and password are required.");
    return;
  }

  // Inline email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Invalid email format.");
    return;
  }
  
  if (password.length < 6) {
  alert("Password must be at least 6 characters.");
  return;
}

  // Everything is valid
  alert("Login successful.");
}