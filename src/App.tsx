import { NavLink, Route, Routes } from 'react-router-dom';
import { NecklaceEditorPage } from './pages/NecklaceEditorPage';
import { SpellBuilderPage } from './pages/SpellBuilderPage';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Spell Glyph Generator</h1>
        <p className="subtitle">
          13-point circular encoding inspired by GorillaOfDestiny&apos;s Spell
          Writing Guide
        </p>
        <nav className="app-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Spell Builder
          </NavLink>
          <NavLink
            to="/editor"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Necklace Editor
          </NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<SpellBuilderPage />} />
          <Route path="/editor" element={<NecklaceEditorPage />} />
        </Routes>
      </main>
    </div>
  );
}
