# Scope of Work: Healthy Foods Program Hub

## 1. Executive Summary
Development of an "Umbrella" digital platform to consolidate the Healthy Foods Program (HFP) activities, partnerships, and technical data. The platform serves as a storytelling engine for scalability and a technical tool for data-driven grant acquisition.

## 2. Key Modules & Features

### A. The Storytelling Timeline (Excitement Engine)
*   **Purpose:** Visualize the "track record" to generate excitement for new launches (e.g., San Francisco).
*   **Features:**
    *   Interactive step-by-step gallery (Community Garden → Community Center → Public Schools → University → Medical Campus).
    *   High-quality photography integration at each phase.
    *   Scaling metrics (reach, duration, location).

### B. Data Intake & Nutritional Analytics
*   **Purpose:** Help nonprofits collect data to receive funding.
*   **Features:**
    *   Nutritional habit surveys (Soda intake, food frequency).
    *   Automated reporting dashboard showing "Data Points" on partnership success.
    *   Intake forms for participation frequency (Weekly/Bi-weekly).

### C. AI Smart Advisor (RAG System)
*   **Purpose:** Advisory system for partners to integrate HFP and plan for grants.
*   **Features:**
    *   Gemini-powered Chat Interface.
    *   "Data Bank" integration: Pulls from existing grant proposals and funding documentation.
    *   Real-time advisory on "How to tie nutrition into your specific nonprofit mission."

### D. Partnership & Outreach Hub
*   **Purpose:** Manage and show active locations and schedules.
*   **Features:**
    *   Schedule tracker (6-month outlook).
    *   Location-based activity mapping.
    *   Partner directory (Tech partners, Nonprofits, Schools).

### E. Funding & Integration Portal
*   **Purpose:** Simplify the application process for nonprofits.
*   **Features:**
    *   "Single-Click" interest forms.
    *   Grant readiness checklist.

## 3. Design Philosophy (The "Umbrella" Model)
*   **Architecture:** Main entry point (Healthy.com hub) with specialized tabs for Health, Tech, and Outreach.
*   **Aesthetic:** Warm, organic, and human-centric for community sections; technical and precise for data sections.
*   **Interactions:** Fluid motion transitions between tabs to maintain the "conglomerate" feel.

## 4. Technical Stack
*   **Frontend:** React 18, Tailwind CSS, Recharts (Data Viz), Motion (Animations).
*   **AI:** Google Gemini API (RAG architecture for the Data Bank).
*   **Backend:** Express (API Proxy) & Firestore (Data Storage/Real-time updates).
