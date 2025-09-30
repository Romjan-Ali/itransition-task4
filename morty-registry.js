import { ClassicMorty } from './classic-morty.js'
import { LazyMorty } from './lazy-morty.js'

export class MortyRegistry {
  static getMorty(className) {
    switch (className) {
      case 'ClassicMorty':
        return new ClassicMorty()
      case 'LazyMorty':
        return new LazyMorty()
      default:
        throw new Error(`Unknown Morty class: ${className}`)
    }
  }
}
