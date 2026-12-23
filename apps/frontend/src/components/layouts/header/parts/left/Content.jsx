'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import LinearArrowDown from '@icons/pages/LinearArrowDown';

export default function HeaderLeft({ 
  selectedItem, 
  onSelect, 
  menuItems, 
  showBrand = 'Media',
  isSearch = false,
  hideDropdown = false,
  searchLabel = 'Pencarian'
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item, e) => {
    e?.stopPropagation();
    onSelect(item);
    router.push(item.href);
    setIsOpen(false);
  };

  return (
    <div className="flex items-center gap-1" ref={dropdownRef}>
      {showBrand && !isSearch && !hideDropdown && <h1 className="text-h4 text-primary">{showBrand}</h1>}
      {isSearch && <h1 className="text-h4 text-primary">{searchLabel}</h1>}
      {hideDropdown && !isSearch && (
        <h1 className="text-h4 text-primary">
          <span>{selectedItem.label.split(' ')[0]}</span>
          {selectedItem.label.split(' ').length > 1 && ` ${selectedItem.label.split(' ').slice(1).join(' ')}`}
        </h1>
      )}
      {!isSearch && !hideDropdown && (
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1 px-1 py-1 text-secondary radius-8"
          >
            <span className="text-body-base">{selectedItem.label}</span>
            <LinearArrowDown className={`${isOpen ? 'rotate-180' : ''} w-4 h-4`} />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-white border border-light radius-8 py-0 z-50">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className="px-4 py-2 text-primary hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={(e) => handleSelect(item, e)}
                >
                  {item.label}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
