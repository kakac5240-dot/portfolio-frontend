import { useDispatch } from 'react-redux';
import { FaUser } from 'react-icons/fa';
import { openContact } from '../../features/ui/uiSlice';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import DynamicIcon from '../ui/DynamicIcon';

const ICON_STYLES = [
  'bg-primary',
  'bg-indigo-500/40',
  'border border-primary/40 bg-indigo-950',
  'bg-primary',
];

export default function About({ profile, stats }) {
  const dispatch = useDispatch();

  return (
    <section id="apropos" className="border-y border-line bg-surface/60 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
        <div>
          <Badge>À propos de moi</Badge>
          <h2 className="mt-4 max-w-sm text-2xl font-bold text-white sm:text-3xl">{profile.about_title}</h2>
          {profile.about_text && <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{profile.about_text}</p>}
          <Button variant="outline" className="mt-6" onClick={() => dispatch(openContact())} icon={<FaUser className="text-xs" />}>
            En savoir plus sur moi
          </Button>
        </div>

        {stats.length > 0 && (
          <div className="grid grid-cols-2">
            {stats.map((stat, i) => (
              <div
                key={stat.id}
                className={`flex items-center gap-4 p-6 ${i % 2 === 0 ? 'border-r border-line' : ''} ${i < 2 && stats.length > 2 ? 'border-b border-line' : ''}`}
              >
                <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${ICON_STYLES[i % ICON_STYLES.length]} text-xl text-white`}>
                  <DynamicIcon name={stat.icon} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
