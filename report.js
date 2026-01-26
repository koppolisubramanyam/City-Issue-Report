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

  if (!name || !area || !issueType || !description || !priority) {
    alert("Please fill all required fields");
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    const newIssue = {
      id: Date.now(),
      name,
      area,
      issueType,
      description,
      priority,
      image: file ? reader.result : "", 
      status: "Pending",
    };

    let issues = JSON.parse(localStorage.getItem("issues")) || [];
    issues.push(newIssue);
    localStorage.setItem("issues", JSON.stringify(issues));

    alert("Issue submitted successfully!");
    form.reset();
    
  };

  if (file) {
    reader.readAsDataURL(file); //  converting image to Base64
  } else {
    reader.onload(); 
  }
});
