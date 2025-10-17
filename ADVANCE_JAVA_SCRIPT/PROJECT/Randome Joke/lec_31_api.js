let getjoke = document.getElementById("getjoke");
let jokeid = document.querySelector(".jokeid");
let joke_punchline = document.querySelector(".joke_punchline");
let setup = document.querySelector(".setup");
let joketype = document.querySelectorAll(".joketype");
let eror = document.querySelector(".eror");
let api = "https://official-joke-api.appspot.com/random_joke";

getjoke.addEventListener("click", (e) => {
  // Async And Await:----
  async function Get_Api() {
    try {
      let fech = await fetch(api); //fetch network ka use se api le ke aa rha hai 1 sec mai
      //   console.log(fech);
      if (fech.ok) {
        // fetch api cheque krega eroor hai ya nhi or sath mai fetch ki method,property bhi retun krega jo hum use krnge if() mai
        let data = await fech.json(); //convert into object
        console.log(data);
        // console.log( data.type);
        jokeid.innerHTML = data.id;
        joke_punchline.innerHTML = data.punchline;
        setup.innerHTML = data.setup;
        joketype[0].innerHTML = data.type;
        joketype[1].innerHTML = data.type;
      }
    } catch (error) {
      eror.style.color = "red";
      eror.style.display = "block";
      eror.innerHTML = "Some Eror !...";
    }
  }
  Get_Api();

  //async iife function without try / catch
  //  (async function() {
  //     let fech = await fetch(api); //fetch network ka use se api le ke aa rha hai 1 sec mai
  //     //   console.log(fech);
  //     if (fech.ok) { // fetch api cheque krega eroor hai ya nhi or sath mai fetch ki method,property bhi retun krega jo hum use krnge if() mai
  //       let data = await fech.json(); //convert into object
  //       console.log(data);
  //       // console.log( data.type);
  //       jokeid.innerHTML = data.id;
  //       joke_punchline.innerHTML = data.punchline;
  //       setup.innerHTML = data.setup;
  //       joketype[0].innerHTML = data.type;
  //       joketype[1].innerHTML = data.type;
  //     }
  //    else{

  //      eror.style.color = "red";
  //      eror.style.display = "block";
  //      eror.innerHTML = "Some Eror !...";
  //    }
  // })();
});

// Promise
//  fetch(api)// fetch retuen promise
//   .then((res) => {
//     // console.log("res", res);

//     if (res.ok) {
//       return res.json();
//     }
//   })
//   .then((data) => {
//     // console.log("data", data);
//     jokeid.innerHTML = data.id;
//     joke_punchline.innerHTML = data.punchline;
//     setup.innerHTML = data.setup;
//     joketype[0].innerHTML = data.type;
//     joketype[1].innerHTML = data.type;
//   })
//   .catch((error) => {
//     console.log(error);
//     eror.style.color = "red";
//     eror.style.display = "block";
//     eror.innerHTML = "Some Eror !...";
//   });
