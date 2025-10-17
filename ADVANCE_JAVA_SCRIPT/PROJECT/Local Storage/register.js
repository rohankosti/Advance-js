 const form = document.querySelector("form");
        const fullname = document.querySelector("#fullname");
        const email = document.querySelector("#email");
        const password = document.querySelector("#password");
        const confirm_password = document.querySelector("#confirm_password");
        const mobile = document.querySelector("#mobile");
        const error = document.querySelectorAll(".error");



        form.addEventListener("submit", (e) => {
            console.log(fullname.value);
            e.preventDefault();
            if (fullname.value == "") {
                // alert("Enter Your Name");
                error[0].style.display = "block";
                fullname.focus();
            }
            else if (! email.value.includes(".com")) {
                alert("Enter Your Email");
                email.focus();
            }
            else if (password.value == "") {
                alert("Enter Your Password");
                password.focus();
            }
            else if (password.value.length <= 6) {
                alert("Password must be at least 6 characters ")
                password.focus();
            }
            else if (confirm_password.value == "") {
                alert("Enter Confirm Password");
                confirm_password.focus();
            }
            else if (confirm_password.value != password.value) {
                alert("Confirm Password must match with Password");
                confirm_password.focus();
            }
            else if (mobile.value == "" || mobile.value.length != 10) {
                // alert("Enter your Valid Mobile Number ");
                error[4].style.display="block";
                mobile.focus();
            }
            else {
                alert("Form Sucsessfully Submit");
                form.submit();

                   
                window.location.href="Loginform.html";
            }

                  localStorage.setItem("email",email.value)
                  localStorage.setItem("password",password.value)
                  localStorage.setItem("fullname",fullname.value)


                //   window.open=("lec_24_Loginform.html");

              

                    
        });
