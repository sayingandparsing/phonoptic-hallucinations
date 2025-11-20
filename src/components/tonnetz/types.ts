import { EdgeOrientation } from '../../util/tonnetzGeometry'

export interface TonnetzStrokeStyle {
    color: string
    width: number
    dashArray?: string
}

export interface TonnetzCircleStyle {
    radius: number
    fill: string
    labelColor: string
    fontSize: number
    stroke: TonnetzStrokeStyle
}

export interface TonnetzTriangleStyle {
    fill: string
    fillOpacity: number
    edges: Record<EdgeOrientation, TonnetzStrokeStyle>
}

