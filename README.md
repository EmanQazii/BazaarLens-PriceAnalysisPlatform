# Bazaar Lens - Smart Price Tracker & Analytics

Bazaar Lens is a comprehensive full-stack web application designed to track, analyze, and compare product prices across major e-commerce platforms like **Amazon** and **Daraz**. It provides users with historical price trends, competitive insights, and a personalized collection system to stay informed about the best deals.

---

## Key Features

- **Multi-Platform Scraping**: Automated daily scraping of products from Amazon and Daraz using Python and Selenium.
- **Dynamic Price Analytics**: Interactive price history graphs showing trends over the last 6+ days.
- **Smart Search & Suggestions**: Real-time product search with intelligent suggestions.
- **User Authentication**: Secure JWT-based sign-in/sign-up system with personalized product collections.
- **Market Perspective**: Competitive analysis comparing similar products within categories.
- **Feedback System**: Backend-integrated feedback submission with daily rate limiting (3/day per email).
- **Responsive Design**: Modern, premium UI built with React and Tailwind CSS.

---

## Tech Stack

### Frontend
- **Framework**: React.js with TypeScript
- **Styling**: Vanilla CSS (Premium Custom Design)
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **State Management**: React Context API (Auth Context)

### Backend
- **Runtime**: Node.js & Express
- **Database**: MongoDB (Mongoose ODM)
- **Security**: JWT (JSON Web Tokens) & BcryptJS for password hashing
- **Language**: TypeScript

### Scraper
- **Language**: Python 3.9
- **Automation**: Selenium with Chrome Driver
- **Scheduling**: GitHub Actions (runs every 3 days at 2 AM)

---

## Project Structure

```text
BazaarLens-Suite/
├── backend/            # Express API & MongoDB Models
├── tracker/            # React Frontend (Vite)
├── scraper/            # Python Scraping Scripts
├── .github/workflows/  # GitHub Actions for Scrapers
└── README.md           # Project Documentation
```

---

## Getting Started

### 1. Prerequisites
- Node.js (v16+)
- Python 3.9+
- MongoDB (Local or Atlas)
- Chrome Browser (for Scrapers)

### 2. Setup Backend
```bash
cd backend
npm install
# Create .env file with MONGO_URI and JWT_SECRET
npm run dev
```

### 3. Setup Frontend
```bash
cd tracker
npm install
# Create .env file with VITE_API_BASE_URL
npm run dev
```

### 4. Setup Scraper
```bash
cd scraper
pip install -r requirements.txt
python run_scrapers.py --now
```

---

## Deployment

For complete deployment instructions to Netlify, Render, and MongoDB Atlas, please refer to the [**Deployment Guide**](.gemini/antigravity/brain/33782e1d-7a18-4c25-a90b-66253e2f4545/deployment_guide.md).

---

## License
This project is for educational purposes. All data scraped belongs to its respective owners.
