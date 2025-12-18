# **Gesture Drive**

Gesture-Based Control System using Deep Learning

GestureDrive is a hand-gesture recognition model which is tied with NextJS to simulate a car-dashboard which shows real-time gestures being recognized and applying the functions based on the gesture / signal shown. There are 4 gestures in total - Thumbs up(like), thumbs down(dislike), palm, fist. An action is mapped to each of the gestures.

## Project Structure
GestureDrive/
├── app/                    # Next.js App Router pages
├── context/                # React context providers
├── public/                 # Static assets
├── gesture-backend/        # Python backend (ML + CV)
│   ├── main.py             # Backend entry point
│   ├── requirements.txt    # Python dependencies
│   └── ...                 # Gesture logic / models
├── .gitignore
├── README.md
├── package.json
├── next.config.ts
└── tsconfig.json

## Prerequisites

### General

Git

Webcam (required for gesture detection)

Frontend

Node.js (v18 or later recommended)

npm (comes with Node.js)

Backend

Python 3.9 – 3.11

pip

## Getting Started
1️⃣ Clone the Repository
git clone https://github.com/immubashir/GestureDrive-Clean.git
cd GestureDrive-Clean

🖥️ Frontend Setup (Next.js)
Install dependencies: **npm install**

Run the frontend: **npm run dev**


Frontend will be available at: http://localhost:3000

## Backend Setup (Python / ML)
Navigate to backend: cd gesture-backend

Create a virtual environment: python -m venv venv

Activate the virtual environment

Windows (PowerShell):

venv\Scripts\activate


macOS / Linux:

source venv/bin/activate

Install backend dependencies: pip install -r requirements.txt

Run the backend: python main.py


The backend will start processing webcam input and listening for requests.

Running Frontend + Backend Together

You will typically run both servers simultaneously:

Frontend: npm run dev (port 3000)

Backend: python main.py

Once the Virtual Environment is activated, run this command: uvicorn main:app --reload --port 8000 (in the gesture-backend folder)

This is to run the backend server

Backend will start at: http://localhost:8000

## Important Notes
Virtual Environments

venv/ is not committed (by design)


🧪 Troubleshooting

Camera not detected: Ensure no other app is using the webcam

Check OpenCV permissions

Module not found (Python): pip install -r requirements.txt


Port conflicts: Stop other services using the same port

Update ports in config if needed

🛠️ Tech Stack
Frontend

Next.js (App Router)

TypeScript

React

Tailwind CSS

Backend

Python

OpenCV

PyTorch

NumPy

Once in the app, go to: http://localhost:3000/BackendUI, by either using the buttons on screen, or by directly using the url. This will take you to a screen where your webcam will be shown, along side the gestures you perform to identify and perform the mapped action.

## Modes

There are 2 modes, call mode and music mode, the modes can be switched using the buttons provided.

## Authors

Khaja Mubashiruddin -(khajamub@buffalo.edu)

Lucy Bychkov - (lucybych@buffalo.edu)

Anish Devnoor -
