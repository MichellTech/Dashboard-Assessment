function Sk({ className }: { className?: string }) {
    return <div className={`bg-gray-200 animate-pulse rounded-md ${className ?? ""}`} />;
}

export default function ShopDetailSkeleton() {
    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center gap-3 bg-white px-6 py-4 border-b border-gray-200 shrink-0">
                <Sk className="w-8 h-8 rounded-lg" />
                <div className="space-y-1.5">
                    <Sk className="w-24 h-4" />
                    <Sk className="w-48 h-3" />
                </div>
            </div>

            <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden overflow-y-auto">
                {/* Left panel */}
                <div className="w-full md:w-72 md:shrink-0 border-b md:border-b-0 md:border-r border-gray-200 bg-white p-6 space-y-6">
                    <div className="space-y-2">
                        <Sk className="w-28 h-4" />
                        <Sk className="w-20 h-3" />
                        <Sk className="w-8 h-4" />
                    </div>
                    <div className="space-y-3">
                        <Sk className="w-32 h-4" />
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-2.5">
                                <Sk className="w-8 h-8 rounded-full shrink-0" />
                                <div className="flex-1 space-y-1.5">
                                    <Sk className="w-full h-3" />
                                    <Sk className="w-4/5 h-3" />
                                    <Sk className="w-2/5 h-2.5" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right panel */}
                <div className="flex-1 p-6 space-y-6 bg-[#F1F2FA]/80">
                    <div className="space-y-1.5">
                        <Sk className="w-40 h-5" />
                        <Sk className="w-56 h-3" />
                    </div>
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5">
                            {Array.from({ length: 15 }).map((_, i) => (
                                <div key={i} className="space-y-1.5">
                                    <Sk className="w-16 h-2.5" />
                                    <Sk className="w-24 h-4" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <Sk className="w-28 h-4 mb-4" />
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-2">
                                    <Sk className="w-8 h-8 rounded" />
                                    <Sk className="w-full h-3" />
                                    <Sk className="w-12 h-2.5" />
                                    <Sk className="w-16 h-3 mt-2" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="shrink-0 flex justify-end px-6 py-4 bg-white border-t border-gray-200">
                <Sk className="w-44 h-10 rounded-lg" />
            </div>
        </div>
    );
}
