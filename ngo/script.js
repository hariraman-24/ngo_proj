// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyB5e9141w_gsTlEBUZS8e3GXa78ui7H9R0",
  authDomain: "healthcare-4364b.firebaseapp.com",
  databaseURL: "https://healthcare-4364b-default-rtdb.firebaseio.com",
  projectId: "healthcare-4364b",
  storageBucket: "healthcare-4364b.firebasestorage.app",
  messagingSenderId: "630931530680",
  appId: "1:630931530680:web:c6770f5350c6012d35254d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const logsRef = ref(db, "residencyLogs");

// DOM Elements
const idInput = document.getElementById("elderlyId");
const ageInput = document.getElementById("age");
const nameInput = document.getElementById("residentName");
const statusInput = document.getElementById("status");
const notesInput = document.getElementById("notes");
const submitBtn = document.getElementById("submitBtn");
const logsTable = document.getElementById("logsTable");

// Submit Log
submitBtn.addEventListener("click", () => {
  const elderlyId = idInput.value.trim();
  const age = ageInput.value.trim();
  const name = nameInput.value.trim();
  const status = statusInput.value;
  const notes = notesInput.value.trim();

  if (!elderlyId || !age || !name || !status) {
    alert("Please fill all fields!");
    return;
  }

  const logData = {
    elderlyId,
    age,
    name,
    status,
    notes,
    time: new Date().toLocaleString(),
  };

  push(logsRef, logData)
    .then(() => {
      alert("Log added successfully!");
      idInput.value = "";
      ageInput.value = "";
      nameInput.value = "";
      statusInput.value = "";
      notesInput.value = "";
    })
    .catch((err) => console.error("Error:", err));
});

// Display Logs
onValue(logsRef, (snapshot) => {
  logsTable.innerHTML = "";

  if (!snapshot.exists()) {
    logsTable.innerHTML = "<tr><td colspan='7'>No logs found</td></tr>";
    return;
  }

  snapshot.forEach((child) => {
    const log = child.val();
    const key = child.key;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${log.elderlyId}</td>
      <td>${log.name}</td>
      <td>${log.age}</td>
      <td>${log.status}</td>
      <td>${log.notes || "-"}</td>
      <td>${log.time}</td>
      <td><button class="deleteBtn" data-id="${key}">Delete</button></td>
    `;
    logsTable.appendChild(row);
  });
});

// Delete Log
logsTable.addEventListener("click", (e) => {
  if (e.target.classList.contains("deleteBtn")) {
    const id = e.target.dataset.id;
    remove(ref(db, `residencyLogs/${id}`));
  }
});
