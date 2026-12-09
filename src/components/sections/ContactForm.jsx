import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { useSendContactMutation } from '../../services/portfolioApi';
import Button from '../ui/Button';

const EMPTY = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [sendContact, { isLoading, isSuccess, error, data }] = useSendContactMutation();
  const errors = error?.data?.errors ?? {}; // erreurs de validation renvoyées par Laravel (422)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendContact(form).unwrap();
      setForm(EMPTY);
    } catch {
      // l'erreur est déjà exposée par le hook (variable `error`)
    }
  };

  const inputClass =
    'w-full rounded-lg border border-line bg-card px-4 py-2.5 text-sm text-white placeholder:text-muted focus:border-primary focus:outline-none';

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Votre nom" className={inputClass} />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name[0]}</p>}
        </div>
        <div>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Votre e-mail" className={inputClass} />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email[0]}</p>}
        </div>
      </div>
      <div>
        <textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Votre message" className={inputClass} />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message[0]}</p>}
      </div>

      <div className="flex items-center gap-4">
        <Button type="submit" disabled={isLoading} icon={<FaPaperPlane className="text-xs" />}>
          {isLoading ? 'Envoi…' : 'Envoyer le message'}
        </Button>
        {isSuccess && <p className="text-sm text-emerald-400">{data?.message}</p>}
        {error && !error.data?.errors && <p className="text-sm text-red-400">Une erreur est survenue, réessayez.</p>}
      </div>
    </form>
  );
}
