export interface BrazilMapData {
  paths: Record<string, string>
  names: Record<string, string>
  state_bbox_array: Record<string, {
    x: number
    y: number
    x2: number
    y2: number
    cx: string
    cy: string
  }>
  initial_view: { x: number; y: number; x2: number; y2: number }
  proj: string
  proj_coordinates: Array<{ x: number; y: number; lat: number; lng: number }>
}
