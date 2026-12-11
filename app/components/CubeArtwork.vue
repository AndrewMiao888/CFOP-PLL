<template>
  <div class="academy-cube-scene" :class="[`is-${accent}`, { 'is-compact': compact }]" aria-hidden="true">
    <div class="academy-cube-shadow" />
    <svg class="academy-cube" viewBox="0 0 290 280" role="presentation">
      <polygon
        v-for="tile in cubeTiles"
        :key="tile.key"
        :class="tile.face"
        :points="tile.points"
        :fill="tile.fill"
      />
    </svg>
    <span class="academy-cube-spark spark-one">✦</span>
    <span class="academy-cube-spark spark-two">✦</span>
  </div>
</template>

<script setup lang="ts">
type Point = readonly [number, number]
type Face = 'face-top' | 'face-side' | 'face-front'

const props = withDefaults(defineProps<{ compact?: boolean; accent?: string }>(), {
  compact: false,
  accent: 'purple',
})

const faces: { name: Face; corners: readonly [Point, Point, Point, Point]; colors: readonly string[] }[] = [
  {
    name: 'face-top',
    corners: [[34, 104], [190, 83], [83, 33], [239, 12]],
    colors: ['#f8e47a', '#f6d94c', '#f4d23c'],
  },
  {
    name: 'face-side',
    corners: [[190, 83], [239, 12], [206, 242], [255, 171]],
    colors: ['#f3917c', '#eb806b', '#f6a08c'],
  },
  {
    name: 'face-front',
    corners: [[34, 104], [190, 83], [50, 263], [206, 242]],
    colors: [],
  },
]

const frontPalettes: Record<string, readonly string[]> = {
  purple: ['#8270df', '#7663d0', '#8a7ae5'],
  blue: ['#79a9e9', '#6999dc', '#86b5ef'],
  green: ['#75c4a1', '#61b38e', '#87d0ae'],
}

function pointAt(face: typeof faces[number], u: number, v: number): Point {
  const [topLeft, topRight, bottomLeft, bottomRight] = face.corners
  const topX = topLeft[0] + (topRight[0] - topLeft[0]) * u
  const topY = topLeft[1] + (topRight[1] - topLeft[1]) * u
  const bottomX = bottomLeft[0] + (bottomRight[0] - bottomLeft[0]) * u
  const bottomY = bottomLeft[1] + (bottomRight[1] - bottomLeft[1]) * u
  return [topX + (bottomX - topX) * v, topY + (bottomY - topY) * v]
}

const cubeTiles = computed(() => {
  const frontColors = frontPalettes[props.accent] ?? frontPalettes.purple!

  return faces.flatMap((face) => Array.from({ length: 9 }, (_, index) => {
    const column = index % 3
    const row = Math.floor(index / 3)
    const inset = 0.018
    const left = (column + inset) / 3
    const right = (column + 1 - inset) / 3
    const top = (row + inset) / 3
    const bottom = (row + 1 - inset) / 3
    const corners = [
      pointAt(face, left, top),
      pointAt(face, right, top),
      pointAt(face, right, bottom),
      pointAt(face, left, bottom),
    ]
    const colors = face.name === 'face-front' ? frontColors : face.colors

    return {
      key: `${face.name}-${index}`,
      face: face.name,
      fill: colors[index % colors.length],
      points: corners.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' '),
    }
  }))
})
</script>
