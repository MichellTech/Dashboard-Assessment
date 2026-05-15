"use client";
import { useState, useEffect, useRef } from "react";
import { HiX, HiChevronDown } from "react-icons/hi";
import { BsCalendar3 } from "react-icons/bs";
import { toast } from "react-toastify";

const workstations = ["Cutting", "Polishing", "Edging", "CNC", "Waterjet"];

const operators = [
    { name: "Mike Rodriguez", initials: "MR" },
    { name: "Emeka Nwosu", initials: "EN" },
    { name: "Tunde Adeyemi", initials: "TA" },
    { name: "Amaka Okonkwo", initials: "AO" },
    { name: "Chidinma Eze", initials: "CE" },
];

interface Props {
    open: boolean;
    onClose: () => void;
    fabRef: string;
    description: string;
}

function DropdownSelect({
    options,
    value,
    onChange,
    placeholder,
    renderOption,
    renderSelected,
}: {
    options: string[];
    value: string;
    onChange: (v: string) => void;
    placeholder: string;
    renderOption?: (opt: string) => React.ReactNode;
    renderSelected?: (v: string) => React.ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="w-full flex items-center justify-between border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white hover:bg-gray-50 transition-colors"
            >
                <span className={value ? "text-gray-800" : "text-gray-400"}>
                    {value ? (renderSelected ? renderSelected(value) : value) : placeholder}
                </span>
                <HiChevronDown className={`text-gray-400 transition-transform shrink-0 ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <div className="absolute top-full mt-1 left-0 right-0 z-50 bg-white rounded-xl shadow-lg border border-gray-100 py-1">
                    {options.map((opt) => (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => { onChange(opt); setOpen(false); }}
                            className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${value === opt ? "text-primary font-medium" : "text-gray-700"}`}
                        >
                            {renderOption ? renderOption(opt) : opt}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function ScheduleCuttingModal({ open, onClose, fabRef, description }: Props) {
    const [workstation, setWorkstation] = useState("");
    const [hours, setHours] = useState("");
    const [date, setDate] = useState("");
    const [operator, setOperator] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onClose();
        toast.success(
            <div>
                <p className="font-semibold text-sm">Cutting scheduled successful</p>
                <p className="text-xs text-gray-500 mt-0.5">Your cutting schedule was updated successfully.</p>
            </div>
        );
    }

    function handleReset() {
        setWorkstation("");
        setHours("");
        setDate("");
        setOperator("");
    }

    useEffect(() => {
        if (!open) handleReset();
    }, [open]);

    if (!open) return null;

    const operatorOpt = operators.find((o) => o.name === operator);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/30" onClick={onClose} />

            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                    <div>
                        <h2 className="text-base font-semibold text-support-text">Schedule cutting</h2>
                        <p className="text-sm font-bold text-support-text mt-1">{fabRef}</p>
                        <p className="text-xs text-gray-400">{description}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-400 shrink-0 ml-4"
                    >
                        <HiX className="text-lg" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Row: Workstation + Hours */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-500 mb-1.5 block">Select workstation</label>
                            <DropdownSelect
                                options={workstations}
                                value={workstation}
                                onChange={setWorkstation}
                                placeholder="Cutting"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 mb-1.5 block">Hours scheduled</label>
                            <input
                                type="number"
                                min={0}
                                step={0.5}
                                value={hours}
                                onChange={(e) => setHours(e.target.value)}
                                placeholder="Enter hour"
                                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-1 focus:ring-primary placeholder-gray-400"
                            />
                        </div>
                    </div>

                    {/* Schedule date */}
                    <div>
                        <label className="text-xs text-gray-500 mb-1.5 block">Schedule date</label>
                        <div className="relative">
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-1 focus:ring-primary text-gray-700 appearance-none"
                            />
                            <BsCalendar3 className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Assigned operator */}
                    <div>
                        <label className="text-xs text-gray-500 mb-1.5 block">Assigned cooperator</label>
                        <DropdownSelect
                            options={operators.map((o) => o.name)}
                            value={operator}
                            onChange={setOperator}
                            placeholder="Select operator"
                            renderOption={(name) => {
                                const op = operators.find((o) => o.name === name)!;
                                return (
                                    <span className="flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center shrink-0">
                                            {op.initials}
                                        </span>
                                        {name}
                                    </span>
                                );
                            }}
                            renderSelected={(name) => {
                                const op = operators.find((o) => o.name === name)!;
                                return (
                                    <span className="flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center shrink-0">
                                            {op.initials}
                                        </span>
                                        {name}
                                    </span>
                                );
                            }}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 border border-gray-200 rounded-lg py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-lg py-2.5 transition-colors"
                        >
                            Schedule for cutting
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
