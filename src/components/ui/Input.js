"use client";
import PropTypes from 'prop-types';
import { useId } from 'react';

export default function Input({ type = 'text', placeholder = '', label, required = false, className = '', ...props }) {
  const id = useId();
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-foreground">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-md border border-border bg-background px-3 py-2 text-muted-foreground shadow-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
        {...props}
      />
    </div>
  );
}

Input.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  label: PropTypes.string,
  required: PropTypes.bool,
  className: PropTypes.string
};


