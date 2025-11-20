import { CSSProperties, useMemo } from 'react'
import { buildTonnetzPoints, buildTonnetzTriangles, defaultTonnetzNoteGrid, EdgeOrientation } from '../../util/tonnetzGeometry'
import { TonnetzCircle } from './TonnetzCircle'
import { TonnetzTriangle } from './TonnetzTriangle'
import { TonnetzCircleStyle, TonnetzStrokeStyle, TonnetzTriangleStyle } from './types'

export type { TonnetzCircleStyle, TonnetzTriangleStyle, TonnetzStrokeStyle } from './types'

export type PartialStrokeStyle = Partial<TonnetzStrokeStyle>

export interface PartialCircleStyle extends Partial<Omit<TonnetzCircleStyle, 'stroke'>> {
    stroke?: PartialStrokeStyle
}

export interface PartialTriangleStyle extends Partial<Omit<TonnetzTriangleStyle, 'edges'>> {
    edges?: Partial<Record<EdgeOrientation, PartialStrokeStyle>>
}

export interface TonnetzDiagramProps {
    spacing?: number
    noteGrid?: string[][]
    circleStyle?: PartialCircleStyle
    triangleStyle?: PartialTriangleStyle
    className?: string
    style?: CSSProperties
}

const defaultCircleStroke: TonnetzStrokeStyle = {
    color: '#1f1f1f',
    width: 2
}

const defaultCircleStyle: TonnetzCircleStyle = {
    radius: 22,
    fill: '#ffffff',
    labelColor: '#1f1f1f',
    fontSize: 14,
    stroke: defaultCircleStroke
}

const defaultEdgeStroke: Record<EdgeOrientation, TonnetzStrokeStyle> = {
    horizontal: { color: '#d04d4d', width: 2 },
    ascending: { color: '#4d7ad0', width: 2 },
    descending: { color: '#4dd07a', width: 2 }
}

const defaultTriangleStyle: TonnetzTriangleStyle = {
    fill: '#f3f0ff',
    fillOpacity: 0.35,
    edges: defaultEdgeStroke
}

export function TonnetzDiagram(props: TonnetzDiagramProps) {
    const spacing = props.spacing ?? 72
    const noteGrid = props.noteGrid ?? defaultTonnetzNoteGrid

    const circleStyle = useMemo(
        () => mergeCircleStyle(defaultCircleStyle, props.circleStyle),
        [props.circleStyle]
    )

    const triangleStyle = useMemo(
        () => mergeTriangleStyle(defaultTriangleStyle, props.triangleStyle),
        [props.triangleStyle]
    )

    const layout = useMemo(
        () => buildTonnetzPoints({ spacing, noteGrid }),
        [spacing, noteGrid]
    )

    const triangles = useMemo(
        () => buildTonnetzTriangles(layout.grid),
        [layout.grid]
    )

    return (
        <svg
            className={props.className}
            style={props.style}
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            width={layout.width}
            height={layout.height}
            role='img'
        >
            <g className='tonnetz-triangles'>
                {triangles.map(triangle => (
                    <TonnetzTriangle key={triangle.id} triangle={triangle} style={triangleStyle} />
                ))}
            </g>
            <g className='tonnetz-nodes'>
                {layout.points.map(point => (
                    <TonnetzCircle
                        key={point.id}
                        point={point}
                        radius={circleStyle.radius}
                        fill={circleStyle.fill}
                        stroke={circleStyle.stroke}
                        labelColor={circleStyle.labelColor}
                        fontSize={circleStyle.fontSize}
                    />
                ))}
            </g>
        </svg>
    )
}

function mergeCircleStyle(base: TonnetzCircleStyle, override?: PartialCircleStyle): TonnetzCircleStyle {
    if (!override) {
        return base
    }

    return {
        radius: override.radius ?? base.radius,
        fill: override.fill ?? base.fill,
        labelColor: override.labelColor ?? base.labelColor,
        fontSize: override.fontSize ?? base.fontSize,
        stroke: {
            color: override.stroke?.color ?? base.stroke.color,
            width: override.stroke?.width ?? base.stroke.width,
            dashArray: override.stroke?.dashArray ?? base.stroke.dashArray
        }
    }
}

function mergeTriangleStyle(base: TonnetzTriangleStyle, override?: PartialTriangleStyle): TonnetzTriangleStyle {
    if (!override) {
        return base
    }

    const mergedEdges: Record<EdgeOrientation, TonnetzStrokeStyle> = {
        horizontal: mergeStroke(base.edges.horizontal, override.edges?.horizontal),
        ascending: mergeStroke(base.edges.ascending, override.edges?.ascending),
        descending: mergeStroke(base.edges.descending, override.edges?.descending)
    }

    return {
        fill: override.fill ?? base.fill,
        fillOpacity: override.fillOpacity ?? base.fillOpacity,
        edges: mergedEdges
    }
}

function mergeStroke(base: TonnetzStrokeStyle, override?: PartialStrokeStyle): TonnetzStrokeStyle {
    if (!override) {
        return base
    }

    return {
        color: override.color ?? base.color,
        width: override.width ?? base.width,
        dashArray: override.dashArray ?? base.dashArray
    }
}

