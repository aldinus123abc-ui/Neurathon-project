# Neurathon-project
# ***SafeChild Tracker | Neurathon 2026***



###### SafeChild Tracker is an assistive technology dashboard designed to provide a "digital guardian" for children with disabilities or low IQ. The project bridges the gap between hardware (smart goggles) and a remote monitoring interface for parents, ensuring child safety through real-time data and AI analysis





* **Key Features**



1. Neon Cyberpunk  style UI: A high-contrast, modern aesthetic designed for clarity and a professional feel.
2. Live Location Monitoring: A real-time map centered on the  child's whereabouts. (Tracking his movements in real time)
3. AI Guardian Simulation: An automated safety engine that analyzes environment data every 10 seconds (in real product it will be 2 to 3 minutes) providing status logs with randomized time-lapse stamps (10, 20, or 30-minute intervals). It this simulation  randomized scenerios are shown but in the main product a powerful AI model will analyze the surrounding and provide real time  situation of the child.
4. Smart Video Feed: A toggle-controlled live stream from the goggles with "REC" and "LIVE" status indicators.
5. Emergency Voice Bridge: A simulated voice instruction tool to send direct audio commands to the goggles.



* **Tech Stack**



1. Frontend: HTML5, CSS3, JavaScript (ES6 Modules).
2. Mapping API: Leaflet.js with OpenStreetMap.
3. AI Integration: Google Gemini 1.5 Flash (Simulated for this prototype).
4. Deployment: Docker \& Nginx (High-performance web server).



* **How to Build and Run  the Docker**



&nbsp;	Build the Image :



&nbsp;		Bash

&nbsp;		docker build -t safechild-tracker .



&nbsp;	Run the Container:



&nbsp;		Bash

&nbsp;		docker run -d -p 8080:80 safechild-tracker



&nbsp;	To access the App:



&nbsp;		Open your browser and navigate to http://localhost:8080.



* **Project Structure**



&nbsp;	index.html: The structural skeleton of the web application.



&nbsp;	style.css: The Neon style visual layer.



&nbsp;	brain.js: The central logic, map handling, and AI simulation for the prototype model.



&nbsp;	Dockerfile: To run the web app without needing any needing any dependancies






