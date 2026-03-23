import './Button.css';

export default function Button({ children, variant = 'primary', size = 'md', fullWidth, loading, icon: Icon, onClick, type = 'button', className = '', disabled }) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    loading ? 'btn--loading' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={classes} onClick={onClick} type={type} disabled={disabled || loading}>
      {loading && <span className="btn__spinner" />}
      {!loading && Icon && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />}
      {children}
    </button>
  );
}
