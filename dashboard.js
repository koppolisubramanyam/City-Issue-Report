const adminPassword = "admin123"; // you can change this

const enteredPassword = prompt("Enter Admin Password:");

if (enteredPassword !== adminPassword) {
  alert("Enter Valid Password");
  window.location.href = "index.html";
}

// var issueContainer=document.getElementById()

// function getIssues() {
//   return JSON.parse(localStorage.getItem("issues")) || [];
// }

// function displayIssues() {
//   var issues = getIssues();
//   issueContainer.innerHTML = "";

//   if (issues.length === 0) {
//     issueContainer.innerHTML = "no issues reported";
//     return;
//   }

//   issues.forEach(function (issue) {
//     var card = document.createElement("div");
//     card.className = "issue-card";

//     var buttonHTML = "";
//     if (issue.status === "Pending") {
//       buttonHTML = `<button onclick="markResolved(${issue.id})">
//                             Mark as Resolved
//                           </button>`;
//     }

//     card.innerHTML = `
//             <h3>${issue.issueType}</h3>
//             <p><strong>Name:</strong> ${issue.name}</p>
//             <p><strong>Area:</strong> ${issue.area}</p>
//             <p><strong>Description:</strong> ${issue.description}</p>
//             <p><strong>Priority:</strong> ${issue.priority}</p>
//             <p><strong>Status:</strong> ${issue.status}</p>
//             <!--  <p><strong>Image:</strong><img src="${issue.image}"></p> -->
//             <p><strong>Image:</strong><div></div><img style="width :300px;"src=" myimages/${
//               issue.imageName || "No image uploaded"
//             }"></div></p>
//         `;

//     issuesContainer.appendChild(card);
//   });
// }

// // Mark issue as resolved
// function markResolved(id) {
//   var issues = getIssues();

//   issues = issues.map(function (issue) {
//     if (issue.id === id) {
//       issue.status = "Resolved";
//     }
//     return issue;
//   });

//   localStorage.setItem("issues", JSON.stringify(issues));
//   displayIssues();
// }

// displayIssues();

const issuesContainer = document.getElementById("issuesContainer");

// Get issues from LocalStorage
const getIssues = () => {
  return JSON.parse(localStorage.getItem("issues")) || [];
};

// Display issues on page
const displayIssues = () => {
  const issues = getIssues();
  issuesContainer.innerHTML = "";

  if (issues.length === 0) {
    issuesContainer.innerHTML = "<p>No issues reported yet.</p>";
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
            <p><strong>Status:</strong> ${issue.status}</p>
            <!--  <p><strong>Image:</strong><img src="${issue.image}"></p> -->
            <p><strong>Image:</strong><div></div><img style="width :300px;"src=" myimages/${
              issue.imageName || "No image uploaded"
            }"></div></p>

            ${
              issue.status === "Pending"
                ? `<button onclick="markResolved(${issue.id})">Mark as Resolved</button>`
                : ""
            }
        `;

    issuesContainer.appendChild(card);
  });
};

const markResolved = (id) => {
  let issues = getIssues();

  issues = issues.map((issue) => {
    if (issue.id === id) {
      issue.status = "Resolved";
    }
    return issue;
  });

  localStorage.setItem("issues", JSON.stringify(issues));
  displayIssues();
};

displayIssues();

// setInterval(() => {
//   displayIssues();
// }, 1000);

// setInterval(() => {
//   location.reload();
// }, 10000);
