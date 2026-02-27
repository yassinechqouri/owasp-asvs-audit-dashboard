# OWASP ASVS Audit Dashboard

An interactive web-based audit dashboard built with Angular that helps evaluate compliance with the OWASP Application Security Verification Standard (ASVS).

## Features

- Level-based filtering (L1, L2, L3)
- Global compliance score calculation
- Score per security level
- Category-based navigation
- AI-powered recommendations for missing controls
- Modern glassmorphism UI design
- Structured JSON payload for AI analysis

## Tech Stack

- Angular (Standalone Components)
- TypeScript
- HTML / CSS (Custom UI)
- AI Integration (Structured JSON Payload)

## How It Works

1. Load OWASP ASVS checklist.
2. Select implemented security controls.
3. View real-time compliance scores.
4. Filter by security level.
5. Navigate between categories.
6. Generate AI-based remediation recommendations for missing controls.

## AI Integration

The application sends a structured audit payload including:

- Audit date
- Global score
- Implemented controls
- Missing controls
- Selected level filter

The AI then generates security improvement recommendations.

## Installation

```bash
git clone https://github.com/your-username/owasp-asvs-audit-dashboard.git
cd owasp-asvs-audit-dashboard
npm install
ng serve