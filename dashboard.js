const adminPassword = "admin123"; // you can change this

const enteredPassword = prompt("Enter Admin Password:");

if (enteredPassword !== adminPassword) {
  alert("Enter Valid Password");
  window.location.href = "index.html";
}


const issuesContainer = document.getElementById("issuesContainer");
const filterIssues = document.getElementById("filterIssues");
const filterPriority = document.getElementById("filterPriority");
const searchArea = document.getElementById("searchArea");



const getIssues = () => {
  return JSON.parse(localStorage.getItem("issues")) || [];
};


const displayIssues = () => {
  let issues = getIssues();

  const selectedIssue = filterIssues?.value || "";
  const selectedPriority = filterPriority?.value || "";
  const searchText = searchArea?.value.toLowerCase() || "";

  
  issues = issues.filter((issue) => {
    const matchIssue =
      selectedIssue === "" ||
      issue.issueType.toLowerCase() === selectedIssue.toLowerCase();

    const matchPriority =
      selectedPriority === "" ||
      issue.priority.toLowerCase() === selectedPriority.toLowerCase();

    const matchArea = issue.area.toLowerCase().includes(searchText);

    return matchIssue && matchPriority && matchArea;
    
  });



  issuesContainer.innerHTML = "";

  if (issues.length === 0) {
    issuesContainer.innerHTML = "<p>No matching issues found.</p>";
    return;
  }

  issues.forEach((issue) => {
    const card = document.createElement("div");
    card.className = "issue-card";

    card.innerHTML = `
      <h3>${issue.issueType}</h3>
      <p><strong>Name:</strong> ${issue.name}</p>
      <p><strong>Area:</strong> ${issue.area}</p>
      <p><strong>Description:</strong> ${issue.description}</p>
      <p><strong>Priority:</strong> ${issue.priority}</p>

      <p><strong>Status:</strong>
        ${
          issue.status === "Resolved"
            ? `<span style="color:lightgreen;font-weight:bold;">
                ✅ Issue Resolved (will be removed in 3 sec)
              </span>`
            : "Pending"
        }
      </p>

      ${
        issue.image
          ? `<h3 class="image-heading">IMAGE</h3>
             <img src="${issue.image}" style="width:300px">`
          : "<p><strong>Image:</strong> No image uploaded</p>"
      }

      ${
        issue.status === "Pending"
          ? `<button onclick="markResolved(${issue.id})">Mark as Resolved</button>`
          : ""
      }
    `;

    issuesContainer.appendChild(card);
  });
};


filterIssues.addEventListener("change", displayIssues);
filterPriority.addEventListener("change", displayIssues);
searchArea.addEventListener("input", displayIssues);



var markResolved = (id) => {
  let issues = getIssues();

  issues = issues.map((issue) => {
    if (issue.id === id) {
      issue.status = "Resolved";
    }
    return issue;
  });

  localStorage.setItem("issues", JSON.stringify(issues));
  displayIssues()


  setTimeout(() => {
    let updatedIssues = getIssues();
    updatedIssues = updatedIssues.filter((issue) => issue.id !== id);

    localStorage.setItem("issues", JSON.stringify(updatedIssues));
    displayIssues(); 
  }, 3000);
};

displayIssues()












// setInterval(() => {
//   displayIssues();
// }, 1000);

// setInterval(() => {
//   location.reload();
// }, 100000);
