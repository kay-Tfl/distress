// Background carousel
const images = [
    "pic1.png",
    "pic2.png",
    "pic3.png",
    "pic4.png"
];

function changeBackground() {
    const randomIndex = Math.floor(Math.random() * images.length);
    document.body.style.backgroundImage = `url('${images[randomIndex]}')`;
}

changeBackground();
setInterval(changeBackground, 2000);
//instruction section
const instructionsBtn = document.getElementById('instructionsBtn');
const instructionsSection = document.querySelector('.instructionsSection');
instructionsBtn.addEventListener('click', () => {
    instructionsSection.style.display = 'block';
});

// if instructions section is visible, clicking anywhere outside should close it
window.addEventListener('click', (event) => {
    if (instructionsSection.style.display === 'block') {
        if (!instructionsSection.contains(event.target) && event.target !== instructionsBtn) {
            instructionsSection.style.display = 'none';
        }
    }
});
//emergency contact  section
const emergencyContactBtn = document.getElementById('emergencyContactBtn');
const contactSection = document.querySelector('.contactSection');
const closeContactBtn = document.getElementById('closeContactBtn');
const addContactBtn = document.getElementById('addContactBtn');
emergencyContactBtn.addEventListener('click', () => {
    contactSection.style.display = 'block';
});

closeContactBtn.addEventListener('click', () => {
    contactSection.style.display = 'none';
});
window.addEventListener('click', (event) => {
    if (contactSection.style.display === 'block') {
        if (!contactSection.contains(event.target) && event.target !== emergencyContactBtn) {
            contactSection.style.display = 'none';
        }
    }
});
  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
   const viewAddedContactsBtn = document.getElementById('viewAddedContactsBtn')
  const addContactSection = document.querySelector('.addContactSection');
  const listContainer = document.getElementById('listContainer');

function attachDeleteHandlers() {
    const deleteButtons = listContainer.querySelectorAll('.deleteBtn');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const li = btn.parentElement;
            if (li) {
                listContainer.removeChild(li);
                localStorage.setItem('contacts', listContainer.innerHTML);
            }
        });
    });
}

addContactBtn.addEventListener('click', () => {
    if (nameInput.value != "" && phoneInput.value != "") {
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const li = document.createElement("li");
        li.innerHTML = name +" - "+ phone;
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.addEventListener('click', () => {
            listContainer.removeChild(li);
            localStorage.setItem('contacts', listContainer.innerHTML);
        });
        li.appendChild(deleteBtn);
        deleteBtn.classList.add("deleteBtn");
        listContainer.appendChild(li);
        localStorage.setItem('contacts', listContainer.innerHTML);
    } else {
        alert("Please fill the all Spaces");
    }
nameInput.value = "";
phoneInput.value = "";    
});
 const closeAddContactBtn = document.getElementById('closeAddContactBtn');
closeAddContactBtn.addEventListener('click', () => {
    addContactSection.style.display = 'none';
});
viewAddedContactsBtn.addEventListener('click', () =>{
    addContactSection.style.display='block';
});
// Load saved contacts on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedContacts = localStorage.getItem('contacts');
    if (savedContacts) {
        listContainer.innerHTML = savedContacts;
        attachDeleteHandlers();
    }
});

const mainBtn = document.getElementById("mainBtn");
const dialog1 = document.getElementById("normalDialog");
  const closeNormalDialogBtn = document.getElementById('closeNormalDialogBtn');
mainBtn.addEventListener('click',() =>{
    dialog1.showModal();
});
closeNormalDialogBtn.addEventListener('click', () => {
    dialog1.close();
});
const problemSelect = document.getElementById('problemSelect');
const complexDialog = document.getElementById('complexDialog');
const sendComplexBtn = document.getElementById('sendComplexBtn');
sendComplexBtn.addEventListener('click', () => {
    const selectedProblem = problemSelect.value;
   if (selectedProblem === "Police Case") {
        window.location.href = "security.html";
    } else if (selectedProblem === "Health Problem") {
        window.location.href = "health.html";
    } else if (selectedProblem === "Disaster/Accidents") {
        window.location.href = "disaster.html";
    }
});
function sendEmergencyAlert() {
    const contactsHTML = localStorage.getItem('contacts');
    if (!contactsHTML) return alert("No contacts saved!");

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = contactsHTML;

    // FIX: Clean the numbers by removing the "❌" emoji
    const phoneNumbers = Array.from(tempDiv.querySelectorAll('li')).map(li => {
        let text = li.textContent || li.innerText;
        text = text.replace('❌', '').trim(); 
        const parts = text.split(' - ');
        return parts[1] ? parts[1].trim() : null;
    }).filter(num => num);

    if (phoneNumbers.length === 0) return alert("No valid numbers!");
    // Get Location and Send
    navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
        const message = `EMERGENCY! I need help. My location: ${mapsUrl}`;

        try {
            const response = await fetch('http://localhost:3000/send-emergency-sms', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ numbers: phoneNumbers, message: message })
            });
            
            const data = await response.json();
            if (data.success) alert("Emergency alerts sent!");
        } catch (error) {
            alert("Failed to connect to the SMS server.");
        }
    }, () => alert("Please enable GPS to send your location!"));
}