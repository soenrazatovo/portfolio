import './Contact.css'

function ContactSection({ profile }) {
  return (
    <section className="contact section-frame" id="contact" aria-labelledby="contact-title">
      <div className="contact-heading">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">
            Me contacter : <span>
              <a className="contact-inline-link" href={`tel:${profile.phoneLink}`}>{profile.phone}</a>
              {' / '}
              <a className="contact-inline-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            </span>
          </h2>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
