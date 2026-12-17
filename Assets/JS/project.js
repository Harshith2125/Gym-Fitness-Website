let members = JSON.parse(localStorage.getItem("members")) || [];
function updateMemberCount() {
    let today = new Date();
    let activeMembers = members.filter(function(member) {
        let expiryDate = new Date(member.expiryDate);
        return expiryDate > today;
    });
    document.getElementById("total-members").innerText = activeMembers.length;
}
updateMemberCount();
displayMembers();
function getMembershipStatus(member) {
    let today = new Date();
    let expiryDate = new Date(member.expiryDate);
    if (expiryDate > today) {
        return "Active";
    }
    else {
        return "Expired";
    }
}
function displayMembers() {
    let container = document.getElementById("members-list");
    container.innerHTML = "";
    members.forEach(function(member) {
        let status = getMembershipStatus(member);
        let expiryDate = new Date(member.expiryDate);
        console.log("Display Date:", expiryDate.toDateString());
        console.log("Stored Date:", member.expiryDate);
console.log("Converted Date:", expiryDate);
console.log("Valid Date:", !isNaN(expiryDate.getTime()));
        let today = new Date();
        let remainingDays = Math.ceil(
            (expiryDate - today) / (1000 * 60 * 60 * 24)
        );
        let memberCard = document.createElement("div");
        memberCard.classList.add("member-card");
        memberCard.innerHTML = `
            <h3>${member.name}</h3>
            <p>Email: ${member.email}</p>
            <p>Phone: ${member.phone}</p>
            <p>Plan: ${member.plan}</p>
            <p>Expiry Date: ${expiryDate.toDateString()}</p>
            <p>Remaining Days: ${status === "Active" ? remainingDays : 0}</p>
            <p>Status: ${status}</p>
            <hr>
        `;
        container.appendChild(memberCard);
    });
}
let form = document.getElementById("registration-form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let plan = document.getElementById("plan").value;
let startDate = new Date();
let expiryDate = new Date();
if (plan === "Basic") {
    expiryDate.setMonth(expiryDate.getMonth() + 1);
}
else if (plan === "Standard") {
    expiryDate.setMonth(expiryDate.getMonth() + 3);
}
else if (plan === "Premium") {
    expiryDate.setMonth(expiryDate.getMonth() + 6);
}
else if (plan === "Pro") {
    expiryDate.setMonth(expiryDate.getMonth() + 12);
}
console.log("Start Date:", startDate.toDateString());
console.log("Expiry Date:", expiryDate.toDateString());
let today = new Date();
let remainingTime = expiryDate.getTime() - today.getTime();
let remainingDays = Math.ceil(
    remainingTime / (1000 * 60 * 60 * 24)
);
console.log("Remaining Days:", remainingDays);
    let member = {
    name: name,
    email: email,
    phone: phone,
    plan: plan,
    startDate:startDate,
    expiryDate:expiryDate   
};
console.log("Membership Status:", getMembershipStatus(member));
members.push(member);
localStorage.setItem("members", JSON.stringify(members));   
updateMemberCount();
displayMembers();
   console.log(name);
   console.log(email);
   console.log(phone);
   console.log(plan);
  document.getElementById("message").innerText =
    "Registration Successful! Welcome " + name +
    "\nMembership: " + plan +
    "\nExpiry Date: " + expiryDate.toDateString() +
    "\nRemaining Days: " + remainingDays +
    "\nStatus: " + (remainingDays > 0 ? "Active" : "Expired");
});
let contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("contact-message").innerText =
        "Thank you! Your message has been received.";
    contactForm.reset();
});
