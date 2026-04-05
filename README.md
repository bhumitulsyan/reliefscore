# 🏠 ReliefScore India
### AI-Powered Flood Relief Management System

> Built for hackathon — National Disaster Management · Government of India

---

## 🌊 Problem Statement

During flood disasters in India, relief compensation is distributed uniformly — every affected citizen receives the same fixed amount (e.g. ₹25,000) regardless of their actual vulnerability. This leads to:

- The most vulnerable (daily wage workers, large families, uninsured households) receiving the same as less affected citizens
- No data-driven prioritization of who gets relief first
- No transparent explanation of why someone received a certain amount
- No grievance mechanism for citizens to dispute incorrect assessments

---

## 💡 Our Solution

**ReliefScore India** uses a trained **Random Forest ML model** to assess each citizen's flood vulnerability on a scale of 0–100 based on 11 factors. The model's exact score directly drives the compensation amount — meaning every point of vulnerability difference translates to a real rupee difference in relief.

### How it's fairer than a uniform system:

| Citizen | Score | AI Relief | Uniform System |
|---------|-------|-----------|----------------|
| Daily wage worker, 4 dependents, no insurance | 89 | ₹89,000 | ₹25,000 |
| Salaried govt employee, 1 dependent, insured | 34 | ₹34,000 | ₹25,000 |

---

## 🤖 How the ML Model Works

The **Random Forest model** (500 decision trees) was trained on citizen vulnerability data using these 11 features:

| Feature | Description |
|---------|-------------|
| `flood_severity` | Severity of flooding in the citizen's area (1–5) |
| `land_owned` | Amount of agricultural land owned |
| `dependents` | Number of family members dependent on the citizen |
| `is_sole_earner` | Whether the citizen is the only income source |
| `has_insurance` | Whether they have any insurance coverage |
| `savings_months` | Months of savings available |
| `employer_support` | Whether employer is providing support |
| `family_support` | Whether extended family can help |
| `previously_excluded` | Whether excluded from past relief schemes |
| `livelihood_encoded` | Type of occupation (encoded) |
| `house_type_encoded` | Type of house structure (encoded) |

Each tree asks a series of questions like:
> *"Is flood_severity > 4 AND has_insurance = 0 AND dependents > 3?"*

500 trees vote, the majority determines the vulnerability score. This captures **non-linear combinations** of factors that a simple formula cannot.

### Compensation Formula
```
compensation = (vulnerability_score / 100) × max_payout_for_income_category
```
Where max payouts are: Poor → ₹1,00,000 | Lower Middle → ₹75,000 | Middle → ₹50,000 | Upper Middle → ₹25,000

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js |
| Backend | Python / Flask |
| ML Model | Scikit-learn Random Forest |
| Data | Pandas, NumPy |
| Email | Gmail SMTP |
| Auth | Token-based (government), Aadhaar-based (citizen) |

---

## ✨ Features

### 👤 Citizen Portal
- **Login** using Aadhaar number
- **Check relief status** — vulnerability score, priority tier, AI-assessed compensation
- **Score breakdown** — understand why you received your score
- **PDF export** — download official relief summary
- **Report an issue** — 9 complaint categories with document upload
- **Track complaints** — by Aadhaar number or Complaint ID
- **Notifications** — flood alerts, complaint updates, relief approval status

### 🏛️ Government Portal
- **Secure login** — 3 authorized officials only
- **Relief dashboard** — all citizens ranked by vulnerability score
- **Tier & district charts** — visual distribution of affected citizens
- **Approve relief** — triggers automatic email to citizen
- **Grievance management** — view uploaded documents, update status, send replies
- **Auto email notifications** — citizen notified on every status change

---

## 🚀 Running the Project

### Backend
```bash
cd backend
pip install flask flask-cors pandas numpy scikit-learn
python app.py
```
Runs on `http://localhost:5000`

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000`

---

## 👥 Government Login Credentials

| Username | Password |
|----------|----------|
| BHUMITULSYAN | bhumitulsyan |
| PREETISHAJAIN | preetishajain |
| SRISHTISALUJA | srishtisaluja |

---

## 📁 Project Structure

```
reliefscore/
├── backend/
│   ├── app.py              # Flask API + ML inference
│   ├── model.pkl           # Trained Random Forest model
│   ├── citizens.csv        # Citizen database
│   └── uploads/            # Uploaded grievance documents
├── frontend/
│   └── src/
│       ├── App.js           # Main app + notification bell
│       ├── LandingPage.jsx  # Home screen
│       ├── CitizenLogin.jsx # Citizen authentication
│       ├── CitizenView.jsx  # Citizen portal
│       ├── GovLogin.jsx     # Government authentication
│       └── GovView.jsx      # Government dashboard
└── citizens.csv            # Root-level data reference
```

---

## 🎯 Key Differentiators

1. **ML score directly drives compensation** — not just bucketing into tiers
2. **Full grievance lifecycle** — submit → track → government review → email notification
3. **Document upload & viewing** — citizens upload evidence, officials view it
4. **Dual portal system** — separate secure portals for citizens and officials
5. **Transparent scoring** — citizens can see exactly why they received their score

---

## 👨‍💻 Built by

Team ReliefScore — Hackathon 2026
