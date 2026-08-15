// Map a Content.thumbnailGradient value to its CSS gradient. Default -> orange.
const GRADIENTS = {
  orange: 'linear-gradient(135deg, #FF6B2C, #FF5DA2)',
  purple: 'linear-gradient(135deg, #2A2170, #6C5CE7)',
  teal: 'linear-gradient(135deg, #0FB5A6, #2F80ED)',
  blue: 'linear-gradient(135deg, #2F80ED, #6C5CE7)',
  green: 'linear-gradient(135deg, #27AE60, #12B3A6)',
}

export function gradientFor(value) {
  return GRADIENTS[value] || GRADIENTS.orange
}
