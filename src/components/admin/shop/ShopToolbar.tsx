"use client";
import { useState, useRef, useEffect } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { HiChevronDown } from "react-icons/hi";
import { BsDownload } from "react-icons/bs";
import { fabTypes, salesPersons, dateRanges } from "@/utils/shopData";

interface ShopToolbarProps {
    search: string;
    onSearchChange: (v: string) => void;
    dateRange: string;
    onDateRangeChange: (v: string) => void;
    fabType: string;
    onFabTypeChange: (v: string) => void;
    salesPerson: string;
    onSalesPersonChange: (v: string) => void;
    onExportCSV: () => void;
}



function DropdownSelect({
    label,
    options,
    value,
    onChange,
    placeholder,
}: {
    label?: string;
    options: string[];
    value: string;
    onChange: (v: string) => void;
    placeholder: string;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
                {value || placeholder}
                <HiChevronDown
                    className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
                />
            </button>
            {open && (
                <div className="absolute top-full mt-1 left-0 z-20 min-w-[160px] bg-white rounded-xl shadow-lg border border-gray-100 py-1">
                    <button
                        onClick={() => { onChange(""); setOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-400 hover:bg-gray-50"
                    >
                        {placeholder}
                    </button>
                    {options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => { onChange(opt); setOpen(false); }}
                            className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${value === opt ? "text-primary font-medium" : "text-gray-700"}`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function ShopToolbar({
    search,
    onSearchChange,
    dateRange,
    onDateRangeChange,
    fabType,
    onFabTypeChange,
    salesPerson,
    onSalesPersonChange,
    onExportCSV,
}: ShopToolbarProps) {
    return (
        <div className="flex flex-wrap items-center gap-3 mb-4">
            {/* Search */}
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 w-52">
                <IoSearchOutline className="text-gray-400 text-base shrink-0" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by job, Fab ID"
                    className="bg-transparent text-sm text-gray-600 placeholder-gray-400 outline-none w-full"
                />
            </div>

            {/* Date Range */}
            <DropdownSelect
                options={dateRanges.map((r) => r.label)}
                value={dateRange}
                onChange={onDateRangeChange}
                placeholder="Date range"
            />

            {/* FAB Type */}
            <DropdownSelect
                options={fabTypes}
                value={fabType}
                onChange={onFabTypeChange}
                placeholder="FAB type"
            />

            {/* Spacer */}
            <div className="flex-1" />

            {/* Sales Person */}
            <DropdownSelect
                options={salesPersons}
                value={salesPerson}
                onChange={onSalesPersonChange}
                placeholder="Select sales person"
            />

            {/* Export */}
            <button
                onClick={onExportCSV}
                className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
                <BsDownload className="text-base" />
                Export CSV
            </button>
        </div>
    );
}
