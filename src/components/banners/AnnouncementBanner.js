import PropTypes from 'prop-types';

const typeStyles = {
  info: 'bg-muted text-foreground',
  success: 'bg-green-50 text-green-900',
  warning: 'bg-yellow-50 text-yellow-900'
};

export default function AnnouncementBanner({ message, type = 'info' }) {
  const styles = typeStyles[type] || typeStyles.info;
  return (
    <div className={`${styles}`}>
      <div className="container-max py-2 text-sm text-center">
        {message}
      </div>
    </div>
  );
}

AnnouncementBanner.propTypes = {
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['info', 'success', 'warning'])
};


