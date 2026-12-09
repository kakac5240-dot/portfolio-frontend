import { getIcon } from '../../utils/icons';

// Affiche l'icône correspondant à la clé venant de la base (ex : "react")
export default function DynamicIcon({ name, colored = false, className = '' }) {
  const [Icon, color] = getIcon(name);
  return <Icon className={className} style={colored ? { color } : undefined} aria-hidden="true" />;
}
