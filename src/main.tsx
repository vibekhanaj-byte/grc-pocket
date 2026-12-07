import { render } from 'preact'
import '@fontsource/overpass/latin-400.css'
import '@fontsource/overpass/latin-600.css'
import '@fontsource/overpass/latin-800.css'
import '@fontsource/overpass-mono/latin-500.css'
import './styles.css'
import { App } from './App'
import { loadStore } from './store'

loadStore().then(() => render(<App />, document.getElementById('app')!))
