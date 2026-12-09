import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaTimes } from 'react-icons/fa';
import { closeContact } from '../../features/ui/uiSlice';
import ContactForm from './ContactForm';

// Fenêtre qui contient le formulaire de contact (ouverte par les boutons « Me contacter »)
export default function ContactModal() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.ui.contactOpen);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && dispatch(closeContact());
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, dispatch]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 px-4" onClick={() => dispatch(closeContact())}>
      <div
        className="relative w-full max-w-xl rounded-xl border border-line bg-surface p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={() => dispatch(closeContact())} aria-label="Fermer" className="absolute right-4 top-4 text-muted hover:text-white">
          <FaTimes />
        </button>
        <h3 className="mb-6 text-xl font-bold text-white">Écrivez-moi</h3>
        <ContactForm />
      </div>
    </div>
  );
}
