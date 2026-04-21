# Healthy Foods Program Hub

<div align="center">
<img width="1200" height="475" alt="Healthy Foods Program Hub Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## Overview

The Healthy Foods Program Hub is an "umbrella" digital platform designed to consolidate the Healthy Foods Program (HFP) activities, partnerships, and technical data. It serves as a storytelling engine for scalability and a technical tool for data-driven grant acquisition, helping nonprofits integrate nutrition into their missions and secure funding.

## Key Features

### 🏆 Storytelling Timeline
- Interactive step-by-step gallery showcasing program evolution
- High-quality photography integration
- Scaling metrics and success stories

### 📊 Data Intake & Nutritional Analytics
- Nutritional habit surveys and automated reporting
- Data-driven dashboards for partnership success
- Intake forms for participation tracking

### 🤖 AI Smart Advisor
- Gemini-powered chat interface for grant planning
- Integration with existing grant proposals and documentation
- Real-time advisory on nutrition-nonprofit integration

### 🤝 Partnership & Outreach Hub
- Schedule tracker with 6-month outlook
- Location-based activity mapping
- Partner directory for nonprofits, schools, and tech partners

### 💰 Funding & Integration Portal
- Streamlined application process
- Grant readiness checklists

## Tech Stack

- **Frontend:** React 18, Tailwind CSS, Recharts, Motion
- **AI:** Google Gemini API with RAG architecture
- **Backend:** Express API Proxy & Firestore
- **Build:** Vite

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Gemini API key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/agentcies/saga_boi_npo_food.git
   cd saga_boi_npo_food
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Deployment

This project is configured for deployment to GitHub Pages. The site will be available at `https://agentcies.github.io/saga_boi_npo_food/`.

## Contributing

We welcome contributions to improve the Healthy Foods Program Hub. Please feel free to submit issues and pull requests.

## License

This project is private and proprietary to the Healthy Foods Program initiative.
