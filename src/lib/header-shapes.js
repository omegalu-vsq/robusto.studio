const contours = {
  brand: {
    start: [100, 0],
    startHandle: [0, 25],
    nodes: [
      { point: [84, 73], handle: [-9, 17] },
      { point: [39, 87], handle: [-20, -6] },
    ],
    end: [0, 100],
    endHandle: [18, 0],
    amplitude: [1.8, 2],
    verticalAmplitude: [1.8, 3.4],
    phase: 0,
  },
  nav: {
    start: [0, 0],
    startHandle: [16, 18],
    nodes: [
      { point: [-8, 42], handle: [0, 14] },
      { point: [14, 76], handle: [12, 10] },
    ],
    end: [100, 88],
    endHandle: [-44, 0],
    amplitude: [3.2, 1.6],
    verticalAmplitude: [2, 1.5],
    phase: 1.4,
  },
}

const coordinates = (point) => point.map((value) => value.toFixed(2)).join(' ')
const offset = (point, vector, direction = 1) =>
  point.map((value, axis) => value + vector[axis] * direction)
const mix = (from, to, amount) =>
  from.map((value, axis) => value + (to[axis] - value) * amount)

function attachLanguageBubble(start, control, node, bubble, scrollY) {
  const endControl = offset(node.point, node.handle, -1)
  const split = (amount) => {
    const a = mix(start, control, amount)
    const b = mix(control, endControl, amount)
    const c = mix(endControl, node.point, amount)
    const d = mix(a, b, amount)
    const e = mix(b, c, amount)
    return {
      point: mix(d, e, amount),
      leadingControls: [a, d],
      control: e,
      endControl: c,
    }
  }

  // Keep the existing menu curve below the junction. Splitting its first
  // Bézier segment gives the small bubble exactly the same tangent there.
  const junctionY = Math.min(bubble.height * 0.9, node.point[1] * 0.7)
  let low = 0
  let high = 1
  for (let step = 0; step < 20; step++) {
    const middle = (low + high) / 2
    if (split(middle).point[1] < junctionY) low = middle
    else high = middle
  }
  const junction = split((low + high) / 2)
  const point = (x, y) => [bubble.left + x * bubble.width / 54, y * bubble.height / 44]
  const bubbleStart = point(4.5, 0)
  const joinHandle = mix(junction.point, junction.control, -0.6)
  // Move the lower curve along the outline while the button sets its size.
  const shoulderY = 20 + Math.sin(scrollY / 190) * 6
  const bottomX = 22 - Math.sin(scrollY / 230) * 6
  return {
    start: bubbleStart,
    divider: `M${coordinates(start)} C${junction.leadingControls.map(coordinates).join(' ')} ${coordinates(junction.point)}`,
    curves: [
      `C${coordinates(point(1.5, 2))} ${coordinates(point(1, 7))} ${coordinates(point(1, shoulderY))}`,
      `C${coordinates(point(1, shoulderY + 13))} ${coordinates(point(bottomX - 12, 43))} ${coordinates(point(bottomX, 44))}`,
      `C${coordinates(point(bottomX + 12, 45))} ${coordinates(joinHandle)} ${coordinates(junction.point)}`,
      `C${coordinates(junction.control)} ${coordinates(junction.endControl)} ${coordinates(node.point)}`,
    ],
  }
}

export function createHeaderContour(side, scrollY = 0, progress = 0, bubble = null) {
  const contour = contours[side]
  const phase = scrollY / 190 + contour.phase
  const nodes = contour.nodes.map((node, index) => ({
    ...node,
    point: [
      node.point[0] +
        Math.sin(phase + index * 1.9) * contour.amplitude[index] +
        Math.sin(index * 1.7 + contour.phase) * progress * 1.2,
      node.point[1] +
        Math.sin(phase * 0.8 + index * 2.2) * contour.verticalAmplitude[index],
    ],
  }))
  let previous = { point: contour.start, handle: contour.startHandle }
  const curves = nodes.map((node) => {
    const curve = `C${coordinates(offset(previous.point, previous.handle))} ${coordinates(offset(node.point, node.handle, -1))} ${coordinates(node.point)}`
    previous = node
    return curve
  })
  curves.push(
    `C${coordinates(offset(previous.point, previous.handle))} ${coordinates(offset(contour.end, contour.endHandle))} ${coordinates(contour.end)}`,
  )
  let start = contour.start
  let divider = ''
  if (side === 'nav' && bubble) {
    const attached = attachLanguageBubble(
      contour.start,
      offset(contour.start, contour.startHandle),
      nodes[0],
      bubble,
      scrollY,
    )
    start = attached.start
    divider = ` ${attached.divider}`
    curves.splice(0, 1, ...attached.curves)
  }
  const curve = curves.join(' ')

  return {
    edge: `M${coordinates(start)} ${curve}${divider}`,
    fill: `${side === 'brand' ? 'M0 0 H100' : `M100 0 H${start[0].toFixed(2)}`} ${curve} Z`,
  }
}
