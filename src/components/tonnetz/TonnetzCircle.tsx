import { TonnetzPoint } from '../../util/tonnetzGeometry'
import { FC } from 'react'
import { TonnetzStrokeStyle } from './types'

export interface TonnetzCircleProps {
    point: TonnetzPoint
    radius: number
    fill: string
    stroke: TonnetzStrokeStyle
    labelColor: string
    fontSize: number
}

export const TonnetzCircle: FC<TonnetzCircleProps> = (props) => {
    const { point, radius, fill, stroke, labelColor, fontSize } = props

    return (
        <g className='tonnetz-circle'>
            <circle
                cx={point.x}
                cy={point.y}
                r={radius}
                fill={fill}
                stroke={stroke.color}
                strokeWidth={stroke.width}
                strokeDasharray={stroke.dashArray}
            />
            <text
                x={point.x}
                y={point.y + fontSize / 3}
                textAnchor='middle'
                fontSize={fontSize}
                fill={labelColor}
                fontFamily='inherit'
            >
                {point.label}
            </text>
        </g>
    )
}

