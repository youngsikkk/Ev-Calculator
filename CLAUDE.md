# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

전기차 vs 내연기관 총비용 비교기 (EV vs ICE TCO Calculator) - A web application that calculates and compares the total cost of ownership between electric vehicles and internal combustion engine vehicles to determine the break-even point.

## Commands

```bash
npm run dev      # Start development server (Vite)
npm run build    # TypeScript compile + production build
npm run lint     # ESLint check
npm run preview  # Preview production build
```

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4 (via @tailwindcss/vite plugin)
- Recharts (charts)

## Architecture

### Cost Calculation Logic

The core calculation is in [useCalculation.ts](src/hooks/useCalculation.ts):
- **Initial cost** = Vehicle price - Subsidy (EV only) + Registration tax (EV: 4%, ICE: 7%)
- **Annual fuel cost** = Distance / Efficiency × Fuel price
- **Annual tax** = EV fixed 130,000 KRW, ICE based on displacement (80원/cc up to 1600cc, 200원/cc above)
- **Break-even point** = Initial cost difference / Annual savings

### Component Structure

- `InputPanel/` - User input forms (MyConditions, EVInputs, ICEInputs)
- `Results/` - Visualization components (CostComparisonChart, CostBreakdown, Summary)
- Each input component uses `NumberInput` shared component

### Data Files

- [presets.ts](src/data/presets.ts) - Vehicle presets (2024 data: Ioniq6, Model3, Sonata, etc.)
- [taxRates.ts](src/data/taxRates.ts) - Tax calculation functions and rates
- [subsidy.ts](src/data/subsidy.ts) - Regional EV subsidies by province/city
- [chargingRates.ts](src/data/chargingRates.ts) - Home vs public charging rates

## Korean Language

This project uses Korean for:
- UI text and labels
- Code comments
- Variable names in chart data (전기차, 내연기관)

## Styling

- Dark mode supported via Tailwind `dark:` variants
- Responsive design (mobile-first with `md:` breakpoints)
- Color scheme: Blue for EV, Orange for ICE
