export interface PrizeItem {
  icon: string
  name: string
  /** Mensaje divertido que aparece al sacar este premio en el juego de la cuchara */
  resultText: string
  color: string
}

const colors = ['var(--pink-hot)', 'var(--lavender)', 'var(--mint)', 'var(--yellow-bowl)']

// [emoji, nombre que se ve en la cinta, cómo se dice en "¡Tu cucharada trajo …!"]
const list: [string, string, string][] = [
  ['📌', 'Broche', 'un broche'],
  ['🖊️', 'Esfero', 'un esfero'],
  ['🧻', 'Pañitos húmedos', 'pañitos húmedos'],
  ['✏️', 'Lápiz', 'un lápiz'],
  ['🎀', 'Diadema + moña', 'una diadema con moña'],
  ['🧽', 'Beauty blender', 'una beauty blender'],
  ['👁️', 'Delineador', 'un delineador'],
  ['🧸', 'Squishy mini', 'un squishy mini'],
  ['🤏', 'Pinzas skincare', 'unas pinzas skincare'],
  ['⭐', 'Parches estrella x2', '2 parches estrella'],
  ['🧷', 'Hebillas x4', '4 hebillas'],
  ['🖍️', 'Perfilador', 'un perfilador'],
  ['💅', 'Set limas', 'un set de limas'],
  ['☁️', 'Borlas', 'una borla'],
  ['🧶', 'Mini borlas x2', '2 mini borlas'],
  ['🌸', 'Perfumero', 'un perfumero'],
  ['📓', 'Libretita', 'una libretita'],
  ['🧼', 'Jabón mini', 'un jabón mini'],
  ['⚪', 'Disco tela', 'un disco de tela'],
  ['📎', 'Gancho cabello', 'un gancho para el cabello'],
  ['✍️', 'Resaltador x2', '2 resaltadores'],
  ['✨', 'Stickers tira', 'una tira de stickers'],
  ['📿', 'Choker', 'un choker'],
  ['🧴', 'Vaselina', 'una vaselina'],
  ['📏', 'Regla', 'una regla'],
  ['🧦', 'Medias', 'unas medias'],
  ['💧', 'Colágeno', 'un parche de colágeno'],
  ['🪥', 'Foreo', 'un foreo'],
  ['🪞', 'Espejo', 'un espejo'],
  ['🐙', 'Octobuddy', 'un octobuddy'],
  ['🖋️', 'Lapicera', 'una lapicera'],
  ['💇', 'Peine mini', 'un peine mini'],
  ['🎁', 'Bolsita sorpresa', 'una bolsita sorpresa'],
  ['🥤', 'Porta vasos', 'un porta vasos'],
  ['💎', 'Aretes', 'unos aretes'],
  ['📝', 'Post it', 'unos post it'],
  ['💋', 'Lip oil', 'un lip oil'],
  ['👛', 'Monedero', 'un monedero'],
  ['🧖', 'Balaca skincare', 'una balaca skincare'],
  ['💄', 'Lip gloss', 'un lip gloss'],
  ['🔑', 'Llavero', 'un llavero'],
]

export const prizeItems: PrizeItem[] = list.map(([icon, name, what], i) => ({
  icon,
  name,
  resultText: `¡Tu cucharada trajo ${what}!`,
  color: colors[i % colors.length] as string,
}))
