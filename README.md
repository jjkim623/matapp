# Pregnancy Nutrition Tracker

A mobile app for tracking daily nutrition during pregnancy. Enter your baby's gestational age to see recommended daily nutrient levels (sourced from NIH and CDC), log food via USDA search or manual entry, and view your progress as a percentage of daily recommendations.

## Features

- **Gestational age** – Set your baby's current week (1–42) to get trimester-based recommendations
- **Today's progress** – See consumed vs. recommended amounts for key nutrients (calories, protein, iron, folate, calcium, vitamin D, choline, vitamin C, vitamin A)
- **Log food** – Search the USDA FoodData Central database or enter nutrients manually
- **Resources** – CDC-based safe eating guidance (foods to avoid and safer choices)
- **Local storage** – All data stays on your device; no account or backend required

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo Go app on your phone (for testing) or iOS/Android simulator

### Install

```bash
npm install
```

### USDA API Key (for food search)

The food search feature uses the [USDA FoodData Central API](https://fdc.nal.usda.gov/api-guide.html). Get a free API key from [api.data.gov](https://api.data.gov/signup/).

1. Create a `.env` file in the project root:

```
EXPO_PUBLIC_USDA_API_KEY=your_api_key_here
```

2. Or add to `app.json` under `expo.extra`:

```json
{
  "expo": {
    "extra": {
      "EXPO_PUBLIC_USDA_API_KEY": "your_api_key_here"
    }
  }
}
```

Without an API key, only manual food entry will work. Restart the dev server after adding or changing `.env`.

### Run

```bash
npx expo start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Sources

- **Nutrient recommendations:** [NIH Office of Dietary Supplements – Dietary Supplements and Life Stages: Pregnancy](https://ods.od.nih.gov/factsheets/Pregnancy-HealthProfessional/)
- **Food safety guidance:** [CDC – Safer Food Choices for Pregnant Women](https://www.cdc.gov/food-safety/foods/pregnant-women.html)
- **Food data:** [USDA FoodData Central](https://fdc.nal.usda.gov/)

## Disclaimer

This app is for informational use only. Values are not a substitute for medical advice. Always consult your healthcare provider about nutrition during pregnancy.
