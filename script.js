// Search Jobs
function searchJobs() {
  let input = document.getElementById("searchBox").value.toLowerCase();
  let jobs = document.getElementsByClassName("job");

  for (let i = 0; i < jobs.length; i++) {
    let text = jobs[i].innerText.toLowerCase();

    if (text.includes(input)) {
      jobs[i].style.display = "block";
    } else {
      jobs[i].style.display = "none";
    }
  }
}


// Application Submit
function submitApplication(event) {
  event.preventDefault();
  alert("✅ Application Submitted Successfully!");
}

function saveProfile(event) {
  event.preventDefault();
  alert("✅ Profile Updated Successfully!");
}