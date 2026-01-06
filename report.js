// const form = document.getElementById("issueForm");
// const messageDiv = document.getElementById("message");

// form.addEventListener("submit", (e) => {
//   console.log("prevent data");

//   e.preventDefault();

//   const name = document.getElementById("name").value.trim();
//   const area = document.getElementById("area").value.trim();
//   const issueType = document.getElementById("issueType").value;
//   const description = document.getElementById("description").value.trim();
//   const priority = document.getElementById("priority").value;
//   //   const image = document.getElementById("image").value;
//   const imageInput = document.getElementById("image");
//   const file = imageInput.files[0];

//   //   const imageInput = document.getElementById("image");
//   //   const file = imageInput.files[0];

//   if (
//     name === "" ||
//     area === "" ||
//     issueType === "" ||
//     description === "" ||
//     priority === ""
//   ) {
//     messageDiv.textContent = "Fill all fields";
//     messageDiv.style.color = "red";
//     return;
//   }

//   //   const newIssues = {
//   //     id: Date.now(), //unique id
//   //     name: name,
//   //     area: area,
//   //     issueType: issueType,
//   //     description: description,
//   //     priority: priority,
//   //     image: image,
//   //     status: "Pending", //status pending
//   //   };

//   //   let issues = JSON.parse(localStorage.getItem("issues")) || [];

//   //   issues.push(newIssues);

//   //   localStorage.setItem("issues", JSON.stringify(issues));

//   //   // messageDiv.textContent="Successfully Reported Issue"
//   //   // messageDiv.style.color="green"
//   //   // form.reset();

//   //   //   messageDiv.textContent = "✅ Issue submitted successfully!";
//   //   //   messageDiv.style.color = "black";

//   //   alert("✅ Issue submitted successfully!");

//   //   form.reset();

//   const reader = new FileReader();

//   reader.onload = function () {
//     const newIssue = {
//       id: Date.now(),
//       name,
//       area,
//       issueType,
//       description,
//       priority,
//       image: reader.result, // ✅ NO fakepath
//       status: "Pending",
//     };

//     let issues = JSON.parse(localStorage.getItem("issues")) || [];
//     issues.push(newIssue);
//     localStorage.setItem("issues", JSON.stringify(issues));

//     alert("✅ Issue submitted successfully!");
//     form.reset();
//     if (file) {
//       reader.readAsDataURL(file);
//     } else {
//       reader.onload(); // no image selected
//     }
//   };

//   setTimeout(() => {
//     window.location.href = "index.html";
//   }, 1000);
// });


const form = document.getElementById("issueForm");

form.addEventListener("submit", (e) => {
  e.preventDefault(); 

  
  const name = document.getElementById("name").value.trim();
  const area = document.getElementById("area").value.trim();
  const issueType = document.getElementById("issueType").value;
  const description = document.getElementById("description").value.trim();
  const priority = document.getElementById("priority").value;

  
  const imageInput = document.getElementById("image");
  const file = imageInput.files[0];
  console.log((imageName = file ? file.name : ""));

  
  if (
    name === "" ||
    area === "" ||
    issueType === "" ||
    description === "" ||
    priority === ""
  ) {
    alert(" Please fill all required fields");
    return;
  }

  
  const newIssue = {
    id: Date.now(), 
    name: name,
    area: area,
    issueType: issueType,
    description: description,
    priority: priority,
    imageName: imageName, 
    status: "Pending", 
  };

  
  let issues = JSON.parse(localStorage.getItem("issues")) || [];

 
  issues.push(newIssue);

  
  localStorage.setItem("issues", JSON.stringify(issues));

  
  alert("Issue submitted successfully!");

  
  form.reset();
});

// setInterval(() => {
//   location.reload(); // 🔁 FULL PAGE RELOAD
// }, 10000);