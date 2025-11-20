import { FC } from 'react'
import { EdgeOrientation, TonnetzPoint, TonnetzTriangle as TonnetzTriangleGeom, getEdgeOrientation } from '../../util/tonnetzGeometry'
import { TonnetzTriangleStyle } from './types'

export interface TonnetzTriangleProps {
    triangle: TonnetzTriangleGeom
    style: TonnetzTriangleStyle
}

interface EdgeSegment {
    id: string
    start: TonnetzPoint
    end: TonnetzPoint
    orientation: EdgeOrientation
}

export const TonnetzTriangle: FC<TonnetzTriangleProps> = ({ triangle, style }) => {
    const pointsAttr = triangle.points.map(point => `${point.x},${point.y}`).join(' ')
    const edges = buildEdges(triangle.points)

    return (
        <g className={`tonnetz-triangle tonnetz-triangle-${triangle.orientation}`}>
            <polygon
                points={pointsAttr}
                fill={style.fill}
                fillOpacity={style.fillOpacity}
                stroke='none'
            />
            {edges.map(edge => {
                const edgeStyle = style.edges[edge.orientation]
                return (
                    <line
                        key={edge.id}
                        x1={edge.start.x}
                        y1={edge.start.y}
                        x2={edge.end.x}
                        y2={edge.end.y}
                        stroke={edgeStyle.color}
                        strokeWidth={edgeStyle.width}
                        strokeDasharray={edgeStyle.dashArray}
                    />
                )
            })}
        </g>
    )
}

function buildEdges(points: [TonnetzPoint, TonnetzPoint, TonnetzPoint]): EdgeSegment[] {
    const segments: Array<[TonnetzPoint, TonnetzPoint]> = [
        [points[0], points[1]],
        [points[1], points[2]],
        [points[2], points[0]]
    ]

    return segments.map(([start, end], index) => {
        return {
            id: `edge-${index}-${start.id}-${end.id}`,
            start,
            end,
            orientation: getEdgeOrientation(start, end)
        }
    })
}

