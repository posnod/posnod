import React from 'react';

export default function FooterLinks() {
  const year = new Date().getFullYear();
  return (
    <div className="flex flex-col items-end justify-center py-6 text-caption text-primary">
      <div className="flex items-center gap-5">
        <a 
          href="#" 
          className="hover-text-secondary"
        >
          Kebijakan Privasi
        </a>
        <a 
          href="#" 
          className="hover-text-secondary"
        >
          Syarat & Ketentuan
        </a>
      </div>

      <p>
        © {year}, Posnod Labs.
      </p>
      
    </div>
  );
}