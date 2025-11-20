const SQRT_3 = Math.sqrt(3)

export type EdgeOrientation = 'horizontal' | 'ascending' | 'descending'

export interface TonnetzPoint {
    id: string
    label: string
    row: number
    col: number
    x: number
    y: number
}

export interface TonnetzTriangle {
    id: string
    points: [TonnetzPoint, TonnetzPoint, TonnetzPoint]
    orientation: 'up' | 'down'
}

export interface TonnetzLayoutResult {
    points: TonnetzPoint[]
    grid: TonnetzPoint[][]
    width: number
    height: number
    spacing: number
    verticalSpacing: number
}

export interface TonnetzLayoutOptions {
    spacing?: number
    noteGrid?: string[][]
}

export const defaultTonnetzNoteGrid: string[][] = [
    ['F', 'C', 'G', 'D', 'A', 'E', 'B'],
    ['Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G'],
    ['Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C'],
    ['B', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F']
]

export function buildTonnetzPoints(options: TonnetzLayoutOptions = {}): TonnetzLayoutResult {
    const noteGrid = options.noteGrid ?? defaultTonnetzNoteGrid
    const spacing = options.spacing ?? 72
    const verticalSpacing = spacing * (SQRT_3 / 2)

    const grid: TonnetzPoint[][] = []
    const points: TonnetzPoint[] = []

    noteGrid.forEach((rowNotes, rowIndex) => {
        const offset = rowIndex % 2 === 0 ? 0 : spacing / 2
        grid[rowIndex] = []
        rowNotes.forEach((label, colIndex) => {
            const point: TonnetzPoint = {
                id: `${rowIndex}-${colIndex}-${label}`,
                label,
                row: rowIndex,
                col: colIndex,
                x: colIndex * spacing + offset,
                y: rowIndex * verticalSpacing
            }
            grid[rowIndex][colIndex] = point
            points.push(point)
        })
    })

    const width = Math.max(...points.map(point => point.x)) + spacing
    const height = (noteGrid.length - 1) * verticalSpacing + spacing

    return {
        points,
        grid,
        width,
        height,
        spacing,
        verticalSpacing
    }
}

export function buildTonnetzTriangles(grid: TonnetzPoint[][]): TonnetzTriangle[] {
    const triangles: TonnetzTriangle[] = []

    for (let row = 0; row < grid.length - 1; row++) {
        const currentRow = grid[row]
        const nextRow = grid[row + 1]
        const isEvenRow = row % 2 === 0

        const limit = Math.min(currentRow.length, nextRow.length) - 1
        for (let col = 0; col < limit; col++) {
            if (isEvenRow) {
                const upper = currentRow[col]
                const upperRight = currentRow[col + 1]
                const lower = nextRow[col]
                const lowerRight = nextRow[col + 1]

                triangles.push({
                    id: `up-${row}-${col}`,
                    orientation: 'up',
                    points: [upper, upperRight, lower]
                })

                triangles.push({
                    id: `down-${row}-${col}`,
                    orientation: 'down',
                    points: [lower, lowerRight, upperRight]
                })
            } else {
                const lower = currentRow[col]
                const lowerRight = currentRow[col + 1]
                const upperLeft = nextRow[col]
                const upper = nextRow[col + 1]

                triangles.push({
                    id: `up-${row}-${col}`,
                    orientation: 'up',
                    points: [lower, upper, lowerRight]
                })

                triangles.push({
                    id: `down-${row}-${col}`,
                    orientation: 'down',
                    points: [lower, upperLeft, upper]
                })
            }
        }
    }

    return triangles
}

export function getEdgeOrientation(start: TonnetzPoint, end: TonnetzPoint): EdgeOrientation {
    const dy = end.y - start.y
    if (Math.abs(dy) < 0.0001) {
        return 'horizontal'
    }
    return dy > 0 ? 'ascending' : 'descending'
}

