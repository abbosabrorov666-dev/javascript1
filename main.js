var username = "admin";
var password = "12345678";
var age = "18";
var username1 = prompt("Your username");
var password1 = prompt("Your password");
var age = prompt("Your age");
if (username == username1 && password == password1) {
  console.log("Welcome to system");
  if (age >= 19) {
  } else {
    console.log("You are too young");
  }
} else {
  console.log("Wrong login or password");
}
