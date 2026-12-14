// Las posiciones se miden en píxeles sobre un lienzo de 360 × 144.
export function dibujar(ctx, altura, enemigo, distancia) {
  function bloque(x, y, ancho, alto, color) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), ancho, alto)
  }

  const azul = '#152149'
  const blanco = '#fffdf7'
  bloque(0, 0, 360, 144, '#c5ddff')
  bloque(284, 16, 29, 29, '#ffca55')
  bloque(279, 21, 39, 19, '#ffca55')

  // Las nubes y los edificios se mueven más despacio que el suelo.
  for (let i = 0; i < 4; i++) {
    const x = i * 120 - distancia / 12 % 120
    const y = 16 + (i % 2) * 15
    bloque(x, y, 34, 5, blanco)
    bloque(x + 9, y - 6, 14, 6, blanco)
  }
  for (let i = 0; i < 18; i++) {
    const x = i * 24 - distancia / 5 % 72
    const y = 79 - (i % 3) * 9
    bloque(x, y, 22, 38 + (i % 3) * 9, '#aac2f4')
    for (let j = 0; j < 3; j++) bloque(x + 5, y + 6 + j * 7, 10, 3, '#dbe6ff')
  }
  bloque(0, 116, 360, 28, azul)
  bloque(0, 118, 360, 4, '#4661df')
  for (let x = 0; x < 390; x += 24) bloque(x - distancia % 24, 132, 12, 2, '#8297ff')

  // Ordenador con ojos y pies animados.
  const y = 91 - altura
  const paso = altura > 0 ? 0 : Math.floor(distancia / 14) % 2
  bloque(40, y, 24, 21, azul)
  bloque(42, y + 2, 20, 17, blanco)
  bloque(44, y + 4, 16, 11, '#2945ce')
  bloque(49, y + 7, 2, 5, blanco)
  bloque(55, y + 7, 2, 5, blanco)
  bloque(43, y + 21, 6, 4 - paso * 3, azul)
  bloque(55, y + 21, 6, 1 + paso * 3, azul)

  // Bicho rojo con antenas.
  bloque(enemigo, 102, 20, 11, azul)
  bloque(enemigo + 3, 99, 14, 14, azul)
  bloque(enemigo + 2, 104, 16, 7, '#ff654b')
  bloque(enemigo + 4, 105, 3, 4, azul)
  bloque(enemigo + 12, 105, 3, 4, azul)
  for (const lado of [2, 15]) {
    bloque(enemigo + lado, 96, 3, 5, azul)
    bloque(enemigo + lado, 113, 3, 3, azul)
  }
}
