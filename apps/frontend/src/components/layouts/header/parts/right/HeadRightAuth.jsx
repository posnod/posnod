"use client";

import { useState, useRef, useEffect } from "react";
import Button from "@/components/foundations/Button";
import ChevronUp from "@/components/icons/system/ChevronUp";
import ChevronDown from "@/components/icons/system/ChevronDown";

const ROLES = [
  {
    id: "media",
    title: "Media",
    description: "Perluas wawasan dengan mempelajari berbagai bidang.",
  },
  {
    id: "pro",
    title: "Pro+",
    description: "Buat dan bagikan sebagai profesional.",
  },
];

const HeadRightAuth = ({ dropdownWidth = 'w-80' } = {}) => {
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center gap-3">
      {/* Label: body-small/regular (14px), color primary-200 */}
        <span className="text-body-sm font-normal text-primary-200">
          Sedang masuk ke
        </span>

      {/* Dropdown Wrapper */}
      <div ref={wrapperRef} className="relative">
        {/* Trigger Button */}
        <Button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        variant="outline"
        size="md"
        radius="32"
        iconRight={
          open ? (
            <ChevronUp className="w-5 h-5 shrink-0 self-center inline-flex items-center text-primary" />
          ) : (
            <ChevronDown className="w-5 h-5 shrink-0 self-center inline-flex items-center text-primary" />
          )
        }
        className="w-24 px-4 py-1 hover:bg-primary-50 transition-colors flex items-center justify-center cursor-pointer bg-white whitespace-nowrap">

        <span className="text-body-base leading-none text-primary">
            {selectedRole.title}
        </span>
        </Button>

        {/* Dropdown Menu */}
        {open && (
        <ul
            role="listbox"
            className="absolute right-0 mt-1.5 w-70 rounded-xl border border-medium bg-white p-4 shadow-lg shadow-primary-900/5 z-50">
            {ROLES.map((item, index) => (
            <li key={item.id} role="option" aria-selected={item.id === selectedRole.id}>
                <button
                type="button"
                onClick={() => {
                    setSelectedRole(item);
                    setOpen(false);
                }}
                className={`w-full text-left transition-colors cursor-pointer p-2 rounded-xl ${
                    index !== ROLES.length - 1 ? "mb-2" : ""
                }`}
                >
                <div className="text-lg font-medium text-primary-black mb-1.5">
                    {item.title}
                </div>
                
                <div className="text-sm font-normal text-secondary leading-relaxed">
                    {item.description}
                </div>
                </button>
            </li>
            ))}
        </ul>
        )}
      </div>
    </div>
  );
};

export default HeadRightAuth;