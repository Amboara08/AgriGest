import { useEffect, useState } from 'react'
import { Sprout, Warehouse, Leaf, ShieldCheck, Wifi, WifiOff } from 'lucide-react'
import api from './services/api'

const features = [
  { icon: Warehouse, title: 'Exploitations & magasins', text: 'Gérer plusieurs exploitations et leurs entrepôts.' },
  { icon: Leaf, title: 'Cultures & campagnes', text: 'Suivre les parcelles, les cultures et les campagnes maraîchères.' },
  { icon: ShieldCheck, title: 'Suivi phytosanitaire', text: 'Contrôler les délais avant récolte après traitement.' },
]

export default function App() {
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    api.get('/health')
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'))
  }, [])

  return (
    <main className="page">
      <nav className="topbar">
        <a className="brand" href="/">
          <span className="brand-icon"><Sprout size={22} /></span>
          <span>Agri<span className="brand-light">Gest</span></span>
        </a>
        <div className={`connection ${apiStatus}`}>
          {apiStatus === 'online' ? <Wifi size={16} /> : <WifiOff size={16} />}
          {apiStatus === 'checking' ? 'Connexion...' : apiStatus === 'online' ? 'API connectée' : 'API non connectée'}
        </div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="dot" /> PLATEFORME DE GESTION AGRICOLE</div>
        <h1>Votre exploitation,<br /><span>mieux organisée.</span></h1>
        <p className="intro">
          AgriGest centralise la gestion de vos exploitations maraîchères,
          des cultures aux stocks, jusqu'au suivi des récoltes.
        </p>
        <div className="hero-note">
          <ShieldCheck size={19} />
          <span>Une plateforme SaaS conçue pour protéger les données de chaque exploitation.</span>
        </div>
      </section>

      <section className="features">
        {features.map(({ icon: Icon, title, text }) => (
          <article className="feature-card" key={title}>
            <div className="feature-icon"><Icon size={22} /></div>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <footer>
        <span>© {new Date().getFullYear()} AgriGest</span>
        <span>Gestion maraîchère · Ariary (Ar) · Français</span>
      </footer>
    </main>
  )
}
