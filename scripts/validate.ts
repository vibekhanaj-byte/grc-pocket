/* npm run validate */
import path from 'node:path'
import { validateAll } from './lib/validate'
const ROOT = path.resolve(import.meta.dirname, '..')
const { errors, warnings, stats } = validateAll(ROOT)
warnings.forEach((w) => console.warn('warn  ' + w))
errors.forEach((e) => console.error('ERROR ' + e))
console.log(`${stats.fiches} fiches · ${stats.lue} lues · ${stats.recherche} confirmées par recherche · ${stats.verify} à vérifier · ${errors.length} erreur(s) · ${warnings.length} avertissement(s)`)
process.exit(errors.length ? 1 : 0)
