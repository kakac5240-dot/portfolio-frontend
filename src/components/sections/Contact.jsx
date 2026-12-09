import { useDispatch } from 'react-redux';
import { FaArrowRight, FaEnvelope, FaPhone } from 'react-icons/fa';
import { openContact } from '../../features/ui/uiSlice';
import Button from '../ui/Button';
import DynamicIcon from '../ui/DynamicIcon';
import Testimonials from './Testimonials';

export default function Contact({ profile, testimonials, socialLinks }) {
  const dispatch = useDispatch();

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr_0.8fr]">
        <div>
          <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-primary-light">Travaillons ensemble</p>
          <h3 className="text-2xl font-bold text-white">{profile.cta_title}</h3>
          {profile.cta_text && <p className="mt-3 text-sm leading-relaxed text-muted">{profile.cta_text}</p>}
          <Button className="mt-5" onClick={() => dispatch(openContact())} icon={<FaArrowRight className="-rotate-45 text-xs" />}>
            Me contacter
          </Button>
        </div>

        {testimonials.length > 0 ? <Testimonials testimonials={testimonials} /> : <div />}

        <div>
          {socialLinks.length > 0 && (
            <>
              <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-primary-light">Suivez-moi</p>
              <div className="flex gap-5 text-2xl">
                {socialLinks.map((link) => (
                  <a key={link.id} href={link.url} target="_blank" rel="noreferrer" title={link.platform} className="transition hover:opacity-80">
                    <DynamicIcon name={link.icon} colored />
                  </a>
                ))}
              </div>
            </>
          )}
          <ul className="mt-6 space-y-3 text-sm text-muted">
            {profile.email && (
              <li className="flex items-center gap-3"><FaEnvelope className="text-primary-light" /> {profile.email}</li>
            )}
            {profile.phone && (
              <li className="flex items-center gap-3"><FaPhone className="text-primary-light" /> {profile.phone}</li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
