"use client";
import { useState } from "react";
import { ShopItem } from "@/utils/shopData";
import { BsThreeDotsVertical } from "react-icons/bs";
import { TbSelector } from "react-icons/tb";

interface Column<T> {
    key: keyof T | string;
    label: string;
    sortable?: boolean;
    render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T extends { id: number }> {
    columns: Column<T>[];
    data: T[];
    rowsPerPage?: number;
    onRowAction?: (item: T) => void;
    groupByDate?: (item: T) => string;
    formatGroupLabel?: (date: string) => string;
    selectable?: boolean;
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).toUpperCase();
}

type SortDir = "asc" | "desc";

export default function DataTable<T extends { id: number }>({
    columns,
    data,
    rowsPerPage = 10,
    onRowAction,
    groupByDate,
    formatGroupLabel,
    selectable = true,
}: DataTableProps<T>) {
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(rowsPerPage);
    const [sortKey, setSortKey] = useState<string | null>(null);
    const [sortDir, setSortDir] = useState<SortDir>("asc");
    const [selected, setSelected] = useState<number[]>([]);
    const [openMenu, setOpenMenu] = useState<number | null>(null);

    // Sorting
    const sorted = [...data].sort((a, b) => {
        if (!sortKey) return 0;
        const av = (a as any)[sortKey];
        const bv = (b as any)[sortKey];
        if (av == null) return 1;
        if (bv == null) return -1;
        if (av < bv) return sortDir === "asc" ? -1 : 1;
        if (av > bv) return sortDir === "asc" ? 1 : -1;
        return 0;
    });

    // Pagination
    const total = sorted.length;
    const totalPages = Math.ceil(total / perPage);
    const start = (currentPage - 1) * perPage;
    const paginated = sorted.slice(start, start + perPage);

    function toggleSort(key: string) {
        if (sortKey === key) {
            setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        } else {
            setSortKey(key);
            setSortDir("asc");
        }
        setCurrentPage(1);
    }

    function toggleSelect(id: number) {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    }

    function toggleAll() {
        if (selected.length === paginated.length) {
            setSelected([]);
        } else {
            setSelected(paginated.map((r) => r.id));
        }
    }

    // Grouping
    const groups: { label: string; rows: T[] }[] = [];
    if (groupByDate) {
        const map = new Map<string, T[]>();
        paginated.forEach((item) => {
            const key = groupByDate(item);
            if (!map.has(key)) map.set(key, []);
            map.get(key)!.push(item);
        });
        map.forEach((rows, key) => {
            groups.push({
                label: formatGroupLabel ? formatGroupLabel(key) : key,
                rows,
            });
        });
    } else {
        groups.push({ label: "", rows: paginated });
    }

    const pageNumbers: (number | "...")[] = [];
    if (totalPages <= 6) {
        for (let i = 1;i <= totalPages;i++) pageNumbers.push(i);
    } else {
        pageNumbers.push(1, 2);
        if (currentPage > 4) pageNumbers.push("...");
        const around = [currentPage - 1, currentPage, currentPage + 1].filter(
            (p) => p > 2 && p < totalPages
        );
        pageNumbers.push(...around);
        if (currentPage < totalPages - 3) pageNumbers.push("...");
        pageNumbers.push(totalPages);
    }

    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50">
                            {selectable && (
                                <th className="w-10 pl-4 py-3">
                                    <input
                                        type="checkbox"
                                        className="accent-primary"
                                        checked={
                                            paginated.length > 0 &&
                                            selected.length === paginated.length
                                        }
                                        onChange={toggleAll}
                                    />
                                </th>
                            )}
                            {columns.map((col) => (
                                <th
                                    key={col.key as string}
                                    className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"
                                >
                                    {col.sortable ? (
                                        <button
                                            onClick={() => toggleSort(col.key as string)}
                                            className="flex items-center gap-1 hover:text-primary transition-colors"
                                        >
                                            {col.label}
                                            <TbSelector className="text-base text-gray-400" />
                                        </button>
                                    ) : (
                                        col.label
                                    )}
                                </th>
                            ))}
                            {/* Actions col */}
                            <th className="w-10" />
                        </tr>
                    </thead>
                    <tbody>
                        {groups.map((group) => (
                            <>
                                {group.label && (
                                    <tr key={`group-${group.label}`} className="bg-primary/5">
                                        <td
                                            colSpan={
                                                columns.length + (selectable ? 1 : 0) + 1
                                            }
                                            className="px-4 py-2 text-xs font-semibold text-primary tracking-wider"
                                        >
                                            {group.label}
                                        </td>
                                    </tr>
                                )}
                                {group.rows.map((row) => (
                                    <tr
                                        key={row.id}
                                        onClick={() => onRowAction?.(row)}
                                        className={`border-b border-gray-50 transition-colors ${onRowAction ? "cursor-pointer hover:bg-primary/5" : "hover:bg-gray-50/60"}`}
                                    >
                                        {selectable && (
                                            <td className="pl-4 py-3" onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    className="accent-primary"
                                                    checked={selected.includes(row.id)}
                                                    onChange={() => toggleSelect(row.id)}
                                                />
                                            </td>
                                        )}
                                        {columns.map((col) => (
                                            <td
                                                key={col.key as string}
                                                className="px-4 py-3 text-gray-700 whitespace-nowrap"
                                            >
                                                {col.render
                                                    ? col.render(row)
                                                    : ((row as any)[col.key] ?? "-")}
                                            </td>
                                        ))}
                                        <td className="px-2 py-3 relative" onClick={(e) => e.stopPropagation()}>
                                            <button
                                                onClick={() =>
                                                    setOpenMenu(openMenu === row.id ? null : row.id)
                                                }
                                                className="p-1.5 rounded-md hover:bg-gray-100 transition-colors text-gray-400"
                                            >
                                                <BsThreeDotsVertical />
                                            </button>
                                            {openMenu === row.id && (
                                                <div className="absolute right-6 top-2 z-20 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-1">
                                                    <button
                                                        onClick={() => {
                                                            onRowAction?.(row);
                                                            setOpenMenu(null);
                                                        }}
                                                        className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                                                    >
                                                        View Details
                                                    </button>
                                                    <button className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                                                        Edit
                                                    </button>
                                                    <button className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50">
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </>
                        ))}
                        {paginated.length === 0 && (
                            <tr>
                                <td
                                    colSpan={columns.length + (selectable ? 1 : 0) + 1}
                                    className="px-4 py-10 text-center text-gray-400 text-sm"
                                >
                                    No results found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 gap-4 flex-wrap">
                {/* Per page */}
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>Show</span>
                    <select
                        value={perPage}
                        onChange={(e) => {
                            setPerPage(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                        className="border border-gray-200 rounded-md px-2 py-1 text-sm text-gray-700 outline-none focus:ring-1 focus:ring-primary"
                    >
                        {[5, 10, 20, 50].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                    <span>per page</span>
                </div>

                {/* Page info + controls */}
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>
                        {start + 1}–{Math.min(start + perPage, total)} of {total}
                    </span>
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => p - 1)}
                        className="p-1 rounded disabled:opacity-30 hover:text-primary transition-colors"
                    >
                        ←
                    </button>
                    {pageNumbers.map((p, i) =>
                        p === "..." ? (
                            <span key={`ellipsis-${i}`} className="px-1">
                                ...
                            </span>
                        ) : (
                            <button
                                key={p}
                                onClick={() => setCurrentPage(p as number)}
                                className={`w-7 h-7 rounded-md text-sm font-medium transition-colors ${currentPage === p
                                    ? "bg-primary text-white"
                                    : "hover:bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {p}
                            </button>
                        )
                    )}
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                        className="p-1 rounded disabled:opacity-30 hover:text-primary transition-colors"
                    >
                        →
                    </button>
                </div>
            </div>
        </div>
    );
}
