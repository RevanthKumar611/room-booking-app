
const roomList = [
    { name: "Conference Room", booked: false },
    { name: "Meeting Room", booked: false },
    { name: "Training Room", booked: false }
];

function displayRooms() {
    const roomsDiv = document.getElementById("rooms");
    roomsDiv.innerHTML = "";

    roomList.forEach(room => {
        roomsDiv.innerHTML += `
            <div class="room">
                <h3>${room.name}</h3>
                <p class="${room.booked ? 'booked' : 'available'}">
                    ${room.booked ? "Booked" : "Available"}
                </p>
            </div>
        `;
    });
}

function bookRoom() {
    const name = document.getElementById("name").value.trim();
    const selectedRoom = document.getElementById("room").value;
    const message = document.getElementById("message");

    if (name === "") {
        message.textContent = "Please enter your name.";
        return;
    }

    const room = roomList.find(r => r.name === selectedRoom);

    if (room.booked) {
        message.textContent = "This room is already booked.";
        return;
    }

    room.booked = true;
    message.textContent = `${selectedRoom} booked successfully for ${name}!`;

    displayRooms();
}

displayRooms();
