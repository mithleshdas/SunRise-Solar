import React from 'react';

const Logo = ({ className = "" }) => {
  return (
    <img
      src="/sunrise-logo.png"
      alt="SunRise Solar - Powering A Brighter Tomorrow"
      className={`w-auto object-contain ${className || 'h-16 sm:h-20 md:h-24'}`}
    />
  );
};

export default Logo;
