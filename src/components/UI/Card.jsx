import './Card.css';

export default function Card({ children, variant = 'glass', hover = 'lift', padding = 'default', className = '', style, onClick }) {
  const classes = [
    'card',
    `card--${variant}`,
    hover ? `card--hover-${hover}` : '',
    padding !== 'default' ? `card--p-${padding}` : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} style={style} onClick={onClick}>
      {children}
    </div>
  );
}
