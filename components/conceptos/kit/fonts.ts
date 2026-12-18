import localFont from 'next/font/local'

// Tipografías del manual, alojadas en el proyecto: el build no depende de Google Fonts.
const archivo = localFont({
  src: './fonts/archivo-600-700.woff2',
  weight: '600 700',
  variable: '--font-archivo',
  display: 'swap',
})
const plex = localFont({
  src: './fonts/plex-sans-400-600.woff2',
  weight: '400 600',
  variable: '--font-plex',
  display: 'swap',
})
const mono = localFont({
  src: './fonts/plex-mono-400.woff2',
  weight: '400',
  variable: '--font-plex-mono',
  display: 'swap',
  preload: false,
})

export const brandFonts = `${archivo.variable} ${plex.variable} ${mono.variable}`
