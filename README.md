📱 React Native Date Logger

A simple and lightweight React Native app that lets users record timestamps with a single tap. Each time you press “Add Log”, the current date and time are saved and displayed in a list. You can also clear all logs instantly with “Clear All”.

🚀 Features

🕒 Add new timestamps easily

🧹 Clear all logs with one click

🪶 Simple and minimal user interface

⚛️ Built using React Native hooks (useState, useEffect)

📱 Works on both Android and iOS (via Expo or React Native CLI)

🛠️ Technologies Used

React Native

JavaScript (ES6+)

Expo (optional if you use it to run the project)

💻 Installation & Setup

Clone the repository

git clone https://github.com/yourusername/react-native-date-logger.git
cd react-native-date-logger


Install dependencies

npm install
# or
yarn install


Run the app

npm start
# or if you’re using Expo
expo start


Open on your device

Scan the QR code with Expo Go (if using Expo)

Or run it on an emulator (Android/iOS)

📂 Project Structure
ReactNativeDateLogger/
├── App.js              # Main application file
├── package.json
├── node_modules/
└── README.md

🧩 Code Overview
const [dates, setDates] = useState([]);

const newdate = () => {
  const now = new Date();
  setDates([...dates, now.toString()]);
};

const newdateint = () => {
  setDates([]);
};


This simple logic uses React state hooks to store and display date-time logs dynamically.

🖼️ Preview

Displays a list of logged timestamps and provides two buttons:
“Add Log” – adds a new timestamp
“Clear All” – removes all timestamps

🧑‍💻 Author

Your Name
📧 abderrahmanemerstani@gmail.com

🌐 Abderrahmane-MERSTANI
