import './Footer.css'

function Footer({ profile }) {
  return (
    <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.studyLabel}</span><span>{profile.footerNote}</span></footer>
  )
}

export default Footer
