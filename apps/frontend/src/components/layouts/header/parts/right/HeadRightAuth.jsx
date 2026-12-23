"use client";

import { useState, useRef, useEffect } from "react";
import ChevronDown from "@/components/icons/system/ChevronDown";
import ChevronUp from "@/components/icons/system/ChevronUp";

const ROLES = ["Media", "Profesional", "Ink"];

const HeadRightAuth = () => {
    const [role, setRole] = useState(ROLES[0]);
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
        <div className="flex items-center gap-3 text-sm text-neutral-600">
            <span>Sedang masuk ke</span>

            <div ref={wrapperRef} className="relative">
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={open}
                    className="border border-neutral-300 rounded-full px-4 py-1.5 hover:bg-neutral-50 transition-colors flex items-center gap-2 cursor-pointer"
                >
                    {role}
                    {open ? <ChevronUp className="w-2 h-2" /> : <ChevronDown className="w-2 h-2" />}
                </button>

                {open && (
                    <ul
                        role="listbox"
                        className="absolute right-0 mt-2 w-full min-w-max rounded-2xl border border-neutral-200 bg-white p-1 shadow-lg shadow-neutral-900/5"
                    >
                        {ROLES.map((item) => (
                            <li key={item} role="option" aria-selected={item === role}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRole(item);
                                        setOpen(false);
                                    }}
                                    className={`w-full rounded-xl px-4 py-2 text-left transition-colors hover:bg-neutral-50 cursor-pointer ${
                                        item === role ? "bg-neutral-100 font-medium" : ""
                                    }`}
                                >
                                    {item}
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
