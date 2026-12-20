// Visual identity of each concept project. The texts live in the i18n dictionaries.
export type ProjectId = 'shop' | 'restaurant' | 'clinic' | 'travel' | 'listings' | 'training'

export type ProjectStyle = {
  id: ProjectId
  background: string
  ink: string
  accent: string
  onAccent: string
  latinFont: string
  arabicFont: string
}

export const projects: ProjectStyle[] = [
  { id: 'shop', background: '#f3eee2', ink: '#1e2814', accent: '#3f5b1f', onAccent: '#f3eee2', latinFont: 'Bricolage Grotesque', arabicFont: 'Cairo' },
  { id: 'restaurant', background: '#f7f0e4', ink: '#3a1d12', accent: '#b8432b', onAccent: '#f7f0e4', latinFont: 'Fraunces', arabicFont: 'Reem Kufi' },
  { id: 'clinic', background: '#f4f1ea', ink: '#123d2b', accent: '#123d2b', onAccent: '#f4f1ea', latinFont: 'Newsreader', arabicFont: 'Amiri' },
  { id: 'travel', background: '#fbf6ec', ink: '#0f3a33', accent: '#e2a53a', onAccent: '#0f3a33', latinFont: 'DM Serif Display', arabicFont: 'Amiri' },
  { id: 'listings', background: '#f5f4f0', ink: '#16181d', accent: '#2357e8', onAccent: '#ffffff', latinFont: 'Space Grotesk', arabicFont: 'Noto Kufi Arabic' },
  { id: 'training', background: '#fffaf3', ink: '#14213d', accent: '#ff6b4a', onAccent: '#ffffff', latinFont: 'Bricolage Grotesque', arabicFont: 'Tajawal' },
]

export function projectStyle(id: ProjectId): ProjectStyle {
  return projects.find((project) => project.id === id) ?? projects[0]
}
