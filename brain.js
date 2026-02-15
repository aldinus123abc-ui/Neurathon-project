
// 1. setup the map (using Leaflet.js)
var map = L.map('map-area').setView([24.7577, 92.7923], 15);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
var marker = L.marker([24.7577, 92.7923]).addTo(map);
marker.bindPopup("Your Cutie is Here").openPopup();

// 2.Defining Variables
let videoStream = null;
let isRecording = false;
let fakeClock = new Date(); 

// 3. Functions
window.showSection = function(sectionId) {
    document.querySelectorAll('.app-section').forEach(div => div.classList.remove('active-section'));
    document.getElementById(sectionId).classList.add('active-section');

    if(sectionId !== 'video') {
        window.stopCamera();
    }

    if(sectionId === 'map') {
        setTimeout(() => { map.invalidateSize(); }, 100);
    } else if (sectionId === 'video') {
        window.startCamera();
    }
};

//Camera Functions

window.startCamera = async function() {
    const video = document.getElementById('liveFeed');
    const btn = document.getElementById('camToggleBtn');
    const liveDot = document.getElementById('live-dot');
    const recOverlay = document.getElementById('rec-overlay');

    try {
        // Turn on the camera
        videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = videoStream;
        
        if(btn) btn.innerHTML = '<i class="fa-solid fa-power-off"></i> Stop Feed';
        if(liveDot) liveDot.style.display = 'block';
        if(recOverlay) recOverlay.style.display = 'block';

    } catch (err) {
        alert("Camera access denied!");
    }
};

window.stopCamera = function() {
    const video = document.getElementById('liveFeed');
    const btn = document.getElementById('camToggleBtn');
    const liveDot = document.getElementById('live-dot');
    const recOverlay = document.getElementById('rec-overlay');

    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        video.srcObject = null;
        videoStream = null;
    }
    if(btn) btn.innerHTML = '<i class="fa-solid fa-play"></i> Start Feed';
    if(liveDot) liveDot.style.display = 'none';
    if(recOverlay) recOverlay.style.display = 'none';
};

window.toggleCamera = function() {
    const video = document.getElementById('liveFeed');
    
    if (video.srcObject) {
        window.stopCamera();
    } 
    else {
        window.startCamera();
    }
};


window.toggleRecording = function() {
    const btn = document.getElementById('micBtn');
    const status = document.getElementById('record-status');
    if (!isRecording) {
        isRecording = true;
        btn.classList.add('recording-animation');
        status.innerText = "Recording... 00:01"; status.style.color = "red";
    } else {
        isRecording = false;
        btn.classList.remove('recording-animation');
        status.innerText = "Instruction sent to goggles!"; status.style.color = "green";
        setTimeout(() => { status.innerText = "Tap to record message."; status.style.color = "black"; }, 2000);
    }
};

window.closePopup = function() {
    document.getElementById('dangerPopup').style.display = "none";
};

// 4. Fake simulated AI analysis

function simulateAIAnalysis() {
    const logList = document.getElementById('ai-log-list');

    const timeJumps = [10, 20, 30];
    const minutesToJump = timeJumps[Math.floor(Math.random() * timeJumps.length)];
    fakeClock.setMinutes(fakeClock.getMinutes() + minutesToJump);
    const displayTime = fakeClock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const fakeScenarios = [
        { status: "SAFE", message: "Child is looking at a book." },
        { status: "SAFE", message: "Walking in a clear hallway." },
        { status: "SAFE", message: "Sitting safely at a desk." },
        { status: "SAFE", message: "Playing with a safe toy." },
        { status: "DANGER", message: "Child is approaching a busy staircase!" },
        { status: "DANGER", message: "Sharp object detected on the floor nearby!" },
        { status: "DANGER", message: "Child is getting too close to the hot stove." }
    ];

    const randomScenario = fakeScenarios[Math.floor(Math.random() * fakeScenarios.length)];
    let isDanger = randomScenario.status === "DANGER";
    let textToDisplay = `STATUS: ${randomScenario.status} - ${randomScenario.message}`;

    const cssClass = isDanger ? "log-danger" : "log-safe";
    logList.innerHTML = `<div class="log-item ${cssClass}"><strong>${displayTime}:</strong> ${textToDisplay}</div>` + logList.innerHTML;

    if (isDanger) {
        document.getElementById('danger-text').innerText = randomScenario.message;
        document.getElementById('dangerPopup').style.display = "block";
    }
}

setInterval(simulateAIAnalysis, 60000);