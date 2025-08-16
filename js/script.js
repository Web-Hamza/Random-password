const passwordbox = document.getElementById('password');
const length = 12 ;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowercase = "abcdefghijklmnopqrstuvwxyz"
const num = "123456789";
const symbol = "!@#$%^&*()_-+={}[]:;'<>,.?/|~`";

const allchars = uppercase + lowercase + num + symbol ;

function cretepass() {
  let password = "" ; 
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += num[Math.floor(Math.random() * num.length)];
  password += symbol[Math.floor(Math.random() * symbol.length)];

  while (length > password.length) {
  password += allchars[Math.floor(Math.random() * allchars.length)];
  }
  passwordbox.value = password;
}

function copypass() {
  passwordbox.select();
  document.execCommand("copy");
}