import React from "react";

function Sk({ className, style }: { className?: string; style?: React.CSSProperties }) {
    return <div className={`bg-gray-200 animate-pulse rounded-md ${className ?? ""}`} style={style} />;
}

export default function ShopIndexSkeleton() {
    return (
        <div>
            {/* Page header */}
            <div className="flex flex-col bg-white py-6 lg:py-8 px-6 border-b border-gray-200 space-y-2">
                <Sk className="w-20 h-5" />
                <Sk className="w-64 h-3" />
            </div>

            <div className="p-6 space-y-4">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3">
                    <Sk className="w-52 h-10 rounded-lg" />
                    <Sk className="w-36 h-10 rounded-lg" />
                    <Sk className="w-28 h-10 rounded-lg" />
                    <div className="flex-1" />
                    <Sk className="w-40 h-10 rounded-lg" />
                    <Sk className="w-28 h-10 rounded-lg" />
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    {/* Header row */}
                    <div className="flex items-center gap-4 px-4 py-3 border-b border-gray-100 bg-gray-50">
                        <Sk className="w-4 h-4 rounded" />
                        {[80, 60, 60, 80, 72, 100, 72, 72, 56, 80].map((w, i) => (
                            <Sk key={i} className={`h-3 rounded`} style={{ width: w }} />
                        ))}
                    </div>

                    {/* Group label */}
                    <div className="px-4 py-2 bg-primary/5">
                        <Sk className="w-40 h-3" />
                    </div>

                    {/* Rows */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-gray-50">
                            <Sk className="w-4 h-4 rounded shrink-0" />
                            {[80, 60, 60, 80, 72, 100, 72, 72, 56, 80].map((w, j) => (
                                <Sk key={j} className={`h-3.5 rounded`} style={{ width: w }} />
                            ))}
                            <Sk className="w-5 h-5 rounded ml-auto shrink-0" />
                        </div>
                    ))}

                    {/* Pagination footer */}
                    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                            <Sk className="w-10 h-4" />
                            <Sk className="w-16 h-8 rounded-md" />
                            <Sk className="w-16 h-4" />
                        </div>
                        <div className="flex items-center gap-2">
                            <Sk className="w-20 h-4" />
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Sk key={i} className="w-7 h-7 rounded-md" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
