export type TrackingStatus = 'CREATED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'EXCEPTION'

export interface TrackingEvent {
  id: string
  timestamp: string // ISO
  location: string
  description: string
  status: TrackingStatus
}

export interface ShipmentSummary {
  trackingNumber: string
  carrier: 'BlueDart' | 'Delhivery' | 'EcomExpress' | 'DTDC' | 'MockCarrier'
  eta?: string // ISO
  status: TrackingStatus
  from: string
  to: string
  weightKg?: number
  service?: string
}

export interface TrackingResponse {
  summary: ShipmentSummary
  events: TrackingEvent[]
}
