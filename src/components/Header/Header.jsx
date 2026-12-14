import './Header.css'

function Header({ navigation }) {
  return (
    <header className="site-header">
      <a className="brand" href="#accueil" aria-label="Retour à l'accueil"><span className="brand-mark">RS</span><span className="brand-name">RAZATOVO Soen</span></a>
      <nav className="main-navigation" aria-label="Navigation principale">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Me contacter <span aria-hidden="true">↗</span></a>
    </header>
  )
}

export default Header
