# Intucate Mini-Build
## Diagnostic Agent → Summary Customizer Agent Flow

An AI-powered mini analytics platform that evaluates student exam attempts, computes a **Student Quality Index (SQI)**, and generates a personalized performance summary using a prompt-driven workflow.

--------------

## Project Overview
This project simulates a learning analytics engine.
Structured exam attempt data --> Diagnostic Agent computes analytics (SQI) --> Summary Customizer Agent converts the analytics into human-readable insights and recommendations.
This demonstrates a mini agentic workflow built with the MERN stack.

---------------------

## Key Features
- Simple session-based login (localStorage)
- Admin dashboard to:
    1. Save / update AI summary prompt
    2. Paste student attempt JSON
- Generate performance insights
- Custom Student Quality Index (SQI) scoring engine
- Prompt-based summary generation
- Full-stack React + Node.js architecture

--------------------

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- LocalStorage session authentication

### Backend
- Node.js
- Express.js
- REST API

### Logic Layer
- Custom SQI scoring algorithm
- Prompt-driven summary generator

----------------------

## Login
This project uses a demo session login.
Click login --> session stored in localStorage --> Admin dashboard opens.

(No database required.)

------------------

## How to Use

### Step 1 — Login

Open the app and log in.

### Step 2 — Save Prompt (Admin Panel)
Example prompt:

You are a learning performance analyst. 
Generate strengths, weaknesses and study recommendations based on SQI.

Click Save Prompt.

### Step 3 — Paste Student Attempt JSON
Example input:

{
  "student_id": "S123",
  "attempts": [
    {
      "topic": "Borrowing Costs",
      "concept": "Definitions",
      "importance": "A",
      "difficulty": "M",
      "type": "Practical",
      "case_based": false,
      "correct": true,
      "marks": 2,
      "neg_marks": 0.5,
      "expected_time_sec": 90,
      "time_spent_sec": 110,
      "marked_review": false,
      "revisits": 1
    }
  ]
}

### Step 4 — Generate Result
Click Generate Result to receive:
- SQI score
- AI-generated performance summary

-----------------------------

## Live Demo Vidio

![alt text](/frontend/public/Screen%20Recording%202026-02-18%20023117.mp4)
