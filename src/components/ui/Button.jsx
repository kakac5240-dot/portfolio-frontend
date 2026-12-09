const VARIANTS = {
  primary: 'bg-gradient-to-r from-primary to-indigo-500 text-white hover:opacity-90',
  outline: 'border border-line text-white hover:bg-white/5',
};

// `as="a"` permet d'avoir un lien qui ressemble à un bouton
export default function Button({ as: Tag = 'button', variant = 'primary', icon, className = '', children, ...props }) {
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon}
    </Tag>
  );
}
