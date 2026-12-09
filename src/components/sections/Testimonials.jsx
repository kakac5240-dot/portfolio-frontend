import { useState } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import Card from '../ui/Card';

export default function Testimonials({ testimonials }) {
  const [current, setCurrent] = useState(0);
  const item = testimonials[current];

  return (
    <Card className="p-6">
      <div className="flex gap-4">
        <FaQuoteLeft className="mt-1 shrink-0 text-2xl text-primary" />
        <p className="text-sm leading-relaxed text-slate-300">{item.message}</p>
      </div>
      <div className="mt-5 flex items-center gap-3">
        {item.photo_url ? (
          <img src={item.photo_url} alt={item.author_name} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/30 text-sm font-semibold text-white">
            {item.author_name.charAt(0)}
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-white">{item.author_name}</p>
          {item.author_role && <p className="text-xs text-muted">{item.author_role}</p>}
        </div>
      </div>

      {testimonials.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setCurrent(i)}
              aria-label={`Témoignage ${i + 1}`}
              className={`h-1.5 w-1.5 rounded-full ${i === current ? 'bg-primary' : 'bg-line'}`}
            />
          ))}
        </div>
      )}
    </Card>
  );
}
