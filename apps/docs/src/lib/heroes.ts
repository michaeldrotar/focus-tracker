// Pixel art for the arcade page. Each row is the left half, and the right half mirrors it.
type Hero = { name: string; color: string; pixels: string[] }

const colors: Record<string, string> = {
  k: '#17113f',
  w: '#ffffff',
  g: '#9aa5c4',
  G: '#5b658a',
  r: '#ff5470',
  o: '#ff9f43',
  O: '#c96a1c',
  y: '#ffe14d',
  p: '#ff9fc4',
  n: '#58d68d',
  N: '#2e9e63',
  c: '#4de1ff',
  v: '#9b6bff',
  V: '#6a3fd1',
  s: '#ffd3a8',
  b: '#a8714a',
  B: '#d9ab7c',
  m: '#f4ead8',
}

export const heroes: Hero[] = [
  {
    name: 'Cat',
    color: '#7a3b9e',
    pixels:
      '...... o..... oo.... opoooo oooooo oowkoo oowkoo ooooop Ooooko .Ooooo ..OOOO ......'.split(
        ' ',
      ),
  },
  {
    name: 'Bot',
    color: '#1f5fa8',
    pixels:
      '.....r .....G .ggggg gggggg gkkkkk gkcckk gkcckk gkkkkk gggggg ggGgGg .ggggg ..GG..'.split(
        ' ',
      ),
  },
  {
    name: 'Frog',
    color: '#a83c66',
    pixels:
      '...... .www.. .wkkn. nnnnnn nnnnnn nnnnnn nknnnn nnkkkk pnnnnn .nnnnn NNnnnn NN..NN'.split(
        ' ',
      ),
  },
  {
    name: 'Knight',
    color: '#8a5a12',
    pixels:
      '.....r ...rrr ..gggg .ggggg gggggw gkkkkw gkkkkw gggggw ggGgGw ggGgGw .ggggw ..GGGG'.split(
        ' ',
      ),
  },
  {
    name: 'Wizard',
    color: '#1d7a6c',
    pixels:
      '.....v ....vv ...vvy ...vvv ..vvvv VVVVVV .sssss .skkss .sssss .wwwww ..wwww ....ww'.split(
        ' ',
      ),
  },
  {
    name: 'Owl',
    color: '#3b4db0',
    pixels:
      'b..... bb.... bbbbbb bwwwbb wwkkwb wwkkwb bwwwbo bbbbbo bbBBbB bbbBBb .bbbbb ..oo..'.split(
        ' ',
      ),
  },
  {
    name: 'Bunny',
    color: '#b0472f',
    pixels:
      '.mm... .mp... .mp... .mp... .mmmmm mmmmmm mmkkmm mmkkmm mpmmmp mmmmmw .mmmmm ..mmmm'.split(
        ' ',
      ),
  },
  {
    name: 'Panda',
    color: '#2c7d3f',
    pixels:
      '.kk... kkkk.. kkwwww .wwwww wwwwww wkkkww wkwkww wkkkww wwwwwk .wwwkw ..wwww ......'.split(
        ' ',
      ),
  },
]

/** One path for each color, on a 12 by 12 grid. */
export function getPaths({ pixels }: Hero) {
  const paths = new Map<string, string>()
  pixels.forEach((half, y) => {
    const row = half + [...half].reverse().join('')
    ;[...row].forEach((key, x) => {
      const fill = colors[key]
      if (!fill) return
      paths.set(fill, `${paths.get(fill) ?? ''}M${x} ${y}h1v1h-1z`)
    })
  })
  return [...paths].map(([fill, d]) => ({ fill, d }))
}
