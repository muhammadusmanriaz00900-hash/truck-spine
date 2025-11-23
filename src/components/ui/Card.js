"use client";

import PropTypes from 'prop-types';
import { useRef } from 'react';

export default function Card({ title, description, icon: Icon, children, className = '', spotlight = false, spotlightColor = 'rgba(255, 255, 255, 0.25)', imageSrc, imageAlt, imageClassName = '' }) {
  const divRef = useRef(null);

  const handleMouseMove = e => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    divRef.current.style.setProperty('--mouse-x', `${x}px`);
    divRef.current.style.setProperty('--mouse-y', `${y}px`);
    divRef.current.style.setProperty('--spotlight-color', spotlightColor);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={spotlight ? handleMouseMove : undefined}
      className={`card-base p-6 ${spotlight ? 'card-spotlight' : ''} ${className}`}
    >
      {imageSrc && (
        <div className="mb-4 -mx-6 -mt-6">
          <img
            src={imageSrc}
            alt={imageAlt || title || 'Card image'}
            className={`w-full h-40 object-cover ${imageClassName}`}
          />
        </div>
      )}
      {(Icon || title) && (
        <div className="flex items-start gap-4 mb-4">
          {Icon && (
            <div className="h-10 w-10 rounded-md bg-muted text-foreground flex items-center justify-center">
              <Icon className="h-6 w-6" />
            </div>
          )}
          {title && <h3 className="text-lg font-semibold">{title}</h3>}
        </div>
      )}
      {description && <p className="text-foreground mb-4">{description}</p>}
      {children}
    </div>
  );
}

Card.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  icon: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  spotlight: PropTypes.bool,
  spotlightColor: PropTypes.string,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  imageClassName: PropTypes.string
};


