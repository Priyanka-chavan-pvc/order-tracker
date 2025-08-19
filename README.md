# SwiftTrack — Order Delivery Tracking (TypeScript + React + Vite)

A clean, modern demo app for tracking shipments. Enter a tracking number to see summary, ETA and full event timeline.

> This project ships with a **mock API** (`src/api/mock.ts`). Swap it with your real carrier integrations (BlueDart, Delhivery, EcomExpress, etc.).

## Features
- React + TypeScript (Vite)
- Simple global store with Zustand
- Tracking timeline & summary
- Recent history (persisted in `localStorage`)
- Accessible, responsive UI (no CSS framework)

## Getting started
```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Build
```bash
npm run build
npm run preview
```

## Wire up a real API
Replace `fetchTracking()` in `src/api/mock.ts` with a call to your backend. Example shape:

```ts
export interface TrackingResponse {
  summary: {
    trackingNumber: string
    carrier: 'BlueDart' | 'Delhivery' | 'DTDC' | 'EcomExpress' | 'MockCarrier'
    eta?: string // ISO
    status: 'CREATED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'EXCEPTION'
    from: string
    to: string
    weightKg?: number
    service?: string
  }
  events: Array<{
    id: string
    timestamp: string
    location: string
    description: string
    status: 'CREATED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'EXCEPTION'
  }>
}
```

## Notes
- Vite port defaults to 5173
- No external UI libs — you can add Tailwind or Material UI if you like.
- ESLint configured minimally (optional).
