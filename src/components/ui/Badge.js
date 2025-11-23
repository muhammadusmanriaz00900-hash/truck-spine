import PropTypes from 'prop-types';

const variantClasses = {
  success: 'bg-green-100 text-green-800 ring-green-600/20',
  warning: 'bg-yellow-100 text-yellow-800 ring-yellow-600/20',
  info: 'bg-muted text-foreground ring-ring',
  brand: 'bg-accent text-accent-foreground ring-accent/30',
  default: 'bg-card text-card-foreground ring-border'
};

export default function Badge({ variant = 'default', children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}

Badge.propTypes = {
  variant: PropTypes.oneOf(['success', 'warning', 'info', 'brand', 'default']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};


