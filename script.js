function addResident() {
  const name = prompt("Enter resident name:");
  if (!name || !name.trim()) return;

  const age = prompt("Enter resident age:");
  if (!age || !Number.isInteger(Number(age)) || Number(age) < 1 || Number(age) > 120) {
    alert("Please enter a valid age.");
    return;
  }

  const room = prompt("Enter room number:");
  if (!room || !room.trim()) return;

  const table = document.getElementById("residentTable");
  const row = table.insertRow();
  const nameCell = row.insertCell();
  const ageCell = row.insertCell();
  const roomCell = row.insertCell();
  const statusCell = row.insertCell();

  nameCell.textContent = name.trim();
  ageCell.textContent = age;
  roomCell.textContent = room.trim();

  const status = document.createElement("span");
  status.className = "status";
  status.textContent = "Active";
  statusCell.appendChild(status);

  const count = document.getElementById("residentCount");
  count.textContent = Number(count.textContent) + 1;
  alert("Resident added successfully!");
}
