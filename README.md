# Docket — Autonomous Hardware Procurement Operating System

> End-to-end autonomous hardware procurement terminal built for teams that ship physical products. Docket turns natural-language hardware requisitions and BOMs into benchmarked AVL quotes, simulated VoIP & encrypted vendor negotiations, multi-tier spend governance, e-AWB cargo tracking, AS9102 dock inspection, and zero-variance 3-way invoice settlement.

![Docket Story Showcase — Procurement on Autopilot](e2e-qa-results/02_story_mode.png)

---

## Modes & Core Capabilities

Docket operates across three integrated views accessible from the persistent top navigation bar, plus a cross-functional **Corporate Company Hub**:

1. **Terminal (`ChatbotInterface`)**: Dual-pane conversational procurement workstation pairing a 4-step linear pipeline (`01 Spec & BOM` → `02 Radar & RFQ` → `03 Air Cargo` → `04 Scan & Settle`) with a real-time reactive **Landed Procurement Invoice**, **Legal PO Docket**, **Spend Governance P2P**, and **AS9100D CoC** switcher.
2. **Story Showcase (`HeroSection` → `ReceiptClosed`)**: Interactive step-by-step walkthrough of the hardware buying lifecycle, fallback supplier failover (`SourceSlipDemo`), dock barcode scanning, 3-way match, inventory allocation, BOM Watch, and spend intelligence.
3. **Production Ops Console (`OpsConsole`)**: High-density operator workspace for MPN search and distributor scoring matrices (`DigiKey`, `Mouser`, `Arrow`, `Future Electronics`), multi-line BOMs, 3-way reconciliation, and warehouse bin tracking.
4. **Corporate Company Hub (`CorporateCompanyHub`)**: Command modal aligning 7 enterprise procurement functions—Engineering & Requisition, Strategic Sourcing & AVL, Spend Governance & Controllership, Supplier Master SRM, Global Freight & Customs, Dock Quality & Inventory, and Accounts Payable.

---

## Visual Walkthrough

### 1. Global Sourcing Radar & Real-Time Landed Invoice
Parses part specifications (e.g., 450mm carbon-fiber drone wings, `STM32H743VIT6` MCUs, brushless gimbal motors), maps 5 manufacturing clusters (`Shenzhen SZX`, `Taichung RMQ`, `Torrance LAX`, `Lake Constance FDH`, `Mexicali MXL`), calibrates HTS customs tariffs (`8807.30.0090` @ `2.70%`), and updates the live landed cost accumulator in real time.

![Sourcing Radar & Live Invoice](e2e-qa-results/05_requisition_active.png)

### 2. Direct Supplier Telephony & Encrypted Messaging
Includes a **Direct Audio Wire** modal (`VendorCallModal` powered by Gemini dialogue + ElevenLabs / Web Speech TTS fallback) and an encrypted **Direct Supplier Chat** desk (`VendorTextingWidget`) to confirm reel inventory, CoC/RoHS compliance, and unit pricing.

| Direct Audio Wire (VoIP Desk) | Direct Supplier Chat (RFQ Desk) |
| :---: | :---: |
| ![Direct Audio Wire Modal](e2e-qa-results/06_vendor_call_modal.png) | ![Direct Supplier Chat Modal](e2e-qa-results/07_vendor_text_modal.png) |

### 3. Trans-Pacific Flight Watch & Customs Clearance
Tracks active air cargo telemetry (`SZX → LAX/SFO`, carrier options, ADS-B status, and pre-cleared HTS customs entries) while updating freight, customs, and compliance lines on the invoice.

![Flight Cargo Telemetry & Customs](e2e-qa-results/08_step3_flight_telemetry.png)

### 4. Dock Receiving Scan, 3-Way Match & Paid Settlement
Simulates handheld carton barcode sweeps against PO numbers, reconciles PO vs. Goods Receipt Note vs. Vendor Invoice at zero variance, assigns warehouse bins (`AISLE 04 · TIER 2 · BIN 08`), and stamps the landed invoice `[PAID · DOCKET]` with an ACH wire ID and SHA-256 audit hash.

![Dock Receiving & Settled Paid Invoice](e2e-qa-results/10_settled_order.png)

### 5. Production Ops Console & 7-Department Company Hub

| Production Ops Console | Corporate Company Hub (7 Teams) |
| :---: | :---: |
| ![Production Ops Console](e2e-qa-results/03_ops_mode.png) | ![Corporate Company Hub Modal](e2e-qa-results/04_company_hub_modal.png) |

---

## Architecture & Workflow

```
[01. Spec & BOM] ──► [02. Sourcing Radar & SRM] ──► [03. Spend Governance & PO] ──► [04. Flight Cargo & Customs] ──► [05. Dock QA & AS9102 FAI] ──► [06. 3-Way Match & Settlement]
```

### Project Structure

```text
├── public/                     # Static icons and favicon
├── src/
│   ├── components/             # 36 React UI modules (Terminal, Story, Ops, Governance, SRM, QA)
│   ├── data/catalog.ts         # Benchmark MPN catalog, BOM rows, alerts, and inventory data
│   ├── services/
│   │   ├── geminiService.ts    # Gemini Flash BOM parsing, HTS lookup, and vendor negotiation
│   │   └── elevenLabsService.ts# ElevenLabs TTS with Web Speech API fallback
│   ├── types/index.ts          # TypeScript contracts for requests, quotes, BOMs, and inventory
│   ├── App.tsx                 # View mode router (chat | story | ops) and shared state
│   └── main.tsx                # Application entry wrapped in ErrorBoundary
├── e2e-qa-results/             # Puppeteer E2E QA report and captured screenshots
├── run-browser-qa.mjs          # Automated Puppeteer end-to-end verification script
├── TECHNICAL_STACK.md          # Detailed stack and data-flow reference
└── walkthrough.md              # Enterprise procurement lifecycle walkthrough
```

---

## Tech Stack

- **Frontend**: React 19 (`19.3.1`), TypeScript (`~6.0.3`), Vite 8 (`8.3.4`)
- **Styling & Typography**: Vanilla CSS design tokens (`#07122B` Deep Obsidian, `#309EFE` Electric Blue, `#24AB5C` Emerald) with `Funnel Display`, `Inter`, and `Roboto Mono`
- **AI & Voice**: Google Gemini Flash API (`gemini-3.1-flash-lite-preview` → `gemini-3.5-flash` → `gemini-2.5-flash` cascade) and ElevenLabs TTS (with Web Speech API fallback)
- **Icons & Effects**: `lucide-react`, `canvas-confetti`
- **Tooling & QA**: `oxlint` for static analysis and `puppeteer-core` (`run-browser-qa.mjs`) for end-to-end browser verification

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation
```bash
git clone https://github.com/daksh541/Docket.git
cd Docket
npm install
```

### Environment Variables (Optional)
Create a `.env` file from `.env.example` if you want live Gemini and ElevenLabs responses (the app includes built-in simulated fallbacks when keys are omitted):

```bash
cp .env.example .env
```

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

### Scripts
```bash
npm run dev      # Start Vite development server
npm run build    # Type-check with tsc -b and bundle with Vite
npm run lint     # Run oxlint static analysis
npm run preview  # Preview production build locally
```

---

## Documentation
- [TECHNICAL_STACK.md](TECHNICAL_STACK.md) — Technology choices, Gemini failover protocol, and component hierarchy
- [walkthrough.md](walkthrough.md) — 6-stage enterprise procurement, governance, and AS9102 FAI walkthrough
- [e2e-qa-results/qa_report.json](e2e-qa-results/qa_report.json) — Automated browser QA pass summary (`16/16` checks passing, zero console errors)

---

## License
MIT
