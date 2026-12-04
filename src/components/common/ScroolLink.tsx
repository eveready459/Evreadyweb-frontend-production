'use client';
import React from 'react';
type ScrollLinkProps = {
  buttonUrl: string;
  buttonText: string;
  className:string;
};

export default function ScrollLink({ buttonUrl, buttonText,className }: ScrollLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.getElementById(buttonUrl);
    if (target) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <button
      onClick={handleClick}
      className={className}
    >
      {buttonText}
    </button>
  );
}
