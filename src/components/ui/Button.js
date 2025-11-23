import PropTypes from 'prop-types';

const variantClasses = {
  primary: 'bg-primary text-primary-foreground hover:bg-secondary active:bg-secondary focus-visible:ring-ring',
  secondary: 'bg-secondary text-secondary-foreground hover:opacity-90 active:opacity-95 focus-visible:ring-ring',
  outline: 'border border-border text-foreground hover:bg-muted focus-visible:ring-ring',
  yellow: 'bg-yellow-400 text-foreground hover:bg-yellow-500 active:bg-yellow-600 focus-visible:ring-yellow-300'
};

const sizeClasses = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-base',
  lg: 'h-12 px-6 text-lg'
};

// Reusable Button component with variants and sizes
export default function Button({ variant = 'primary', size = 'md', children, onClick, className = '', type = 'button' }) {
  const classes = `btn-base ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'yellow']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset'])
};


