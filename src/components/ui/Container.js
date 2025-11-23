import PropTypes from 'prop-types';

// Container ensures consistent max-width and horizontal padding
export default function Container({ children, className = '' }) {
  return <div className={`container-max ${className}`}>{children}</div>;
}

Container.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string
};


