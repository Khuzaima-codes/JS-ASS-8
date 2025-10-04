// var usName = document.getElementById("username");
// var usEmail = document.getElementById("email");
// var usPassword = document.getElementById("password");
// function submitting() {
//     var submitName = document.getElementById("user-name");
//     var submitEmail = document.getElementById("user-email");
//     var submitPassword = document.getElementById("user-password");
//     if (usName.value !== "" && usEmail.value !== "" && usPassword.value !== "") {
//         submitName.innerText = usName.value;
//         submitEmail.innerText = usEmail.value;
//         submitPassword.innerText = usPassword.value;
//     } else{
//         alert("required fields are not filled");
//     }
// }


// function read() {
//     var para = document.getElementById("para");
//     var link = document.getElementById("read");

//     if (link.innerText == "read more") {
//         para.innerText = "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio quibusdam aut numquam mollitia est ex aspernatur culpa totam?";
//         link.innerText = "read less";
//     } else {
//         para.innerText = "Lorem ipsum, dolor sit amet consectetur adipisicing elit.";
//         link.innerText = "read more";
//     }
// }

// function addingDetail(button) {
//     var name = document.getElementById("name");
//     var age = document.getElementById("age");
//     var email = document.getElementById("email");
//     var password = document.getElementById("password");
//     var roll = document.getElementById("roll-no");

//     if (button.innerHTML == "add detail") {
//         var takeName = prompt("Enter your name");
//         var takeAge = prompt("Enter your age");
//         var takeEmail = prompt("Enter your email");
//         var takePassword = prompt("Enter your Password");
//         var takeRollNo = prompt("Enter your roll no");
    
//         name.innerHTML = takeName;
//         age.innerHTML = takeAge;
//         email.innerHTML = takeEmail;
//         password.innerHTML = takePassword;
//         roll.innerHTML = takeRollNo;
//         button.innerHTML = "delete";
//     }else{
//         name.innerHTML = "";
//         age.innerHTML = "";
//         email.innerHTML = "";
//         password.innerHTML = "";
//         roll.innerHTML = "";
//         button.innerHTML = "add detail";
//     }

// }