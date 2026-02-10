let text = "Wonderful Joyful Happiness Time Task Apple";
console.log(text.match(/\b[^Aa\s]{6,}\b/g)); 


var arr = [
  {
    userName: "Test",
    lastName: "Test",
    email: "test.test@gmail.com"
  },
  {
    userName: "Dmitro",
    lastName: "Porohov",
    email: "dmitro.porohov@yahoo.com"
  },
  {
    userName: "Andrii",
    lastName: "",
    email: "andrii@mail.ru" 
  }
];

var reg = /^[a-z0-9]+(\.[a-z0-9]+)?@(gmail\.com|yahoo\.com)$/i;

var trustedEmails = [];

for (var i = 0; i < arr.length; i++) {
  var email = arr[i].email;

  if (reg.test(email)) {
    trustedEmails.push(email);
  }
}

console.log(trustedEmails);
