
    let email = document.querySelector("#email");
    let password = document.querySelector("#password");
    let loginform = document.querySelector("#loginform");
    let error = document.querySelector("#userError");
    let passError = document.querySelector("#passError");
    console.log(error);
    
    //  console.log(email.value);
    //  console.log(password.value);
    //  console.log(loginform);



    let local_email = localStorage.getItem("email");
    let local_password = localStorage.getItem("password");

    loginform.addEventListener("submit", (e) => {

      e.preventDefault();
      if (email.value == "") {
         error.innerText="Enter Your Email";
         email.focus();
        }
        
        else if (password.value == "") {
        passError.innerText="Enter Your Password";
        password.focus();
        
      }
      else if (email.value != local_email) {
        error.innerText="Email Does Not Match Your Register Email";
        email.focus();
        
      }
      else if (password.value != local_password) {
        passError.innerText="Password Does Not Match Your Register Password";
        password.focus();
        
      }

      else {
        setTimeout(() => {
          window.location.href = "Dashboard.html"
          
        },3000);
         
      }

    });
