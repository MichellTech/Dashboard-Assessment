import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { shopData, UploadedFile } from "@/utils/shopData";
import { HiArrowLeft } from "react-icons/hi";
import { BsFiletypePdf, BsImage, BsFileEarmarkCode } from "react-icons/bs";
import ScheduleCuttingModal from "@/components/admin/shop/ScheduleCuttingModal";
import ShopDetailSkeleton from "@/components/admin/shop/ShopDetailSkeleton";

function FileIcon({ type }: { type: UploadedFile["type"] }) {
    if (type === "dwg") return <BsFileEarmarkCode className="text-3xl text-green-600" />;
    if (type === "pdf") return <BsFiletypePdf className="text-3xl text-red-500" />;
    return <BsImage className="text-3xl text-blue-500" />;
}

function DetailField({ label, value }: { label: string; value: string | number }) {
    return (
        <div className="flex flex-col gap-0.5">
            <span className="text-xs text-gray-400">{label}</span>
            <span className="text-sm font-semibold text-support-text truncate">{value}</span>
        </div>
    );
}

export default function ShopDetailPage() {
    const router = useRouter();
    const { id } = router.query;
    const item = shopData.find((s) => s.id === Number(id));
    const [scheduleOpen, setScheduleOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const t = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(t);
    }, [id]);

    if (loading) return <ShopDetailSkeleton />;

    if (!item) {
        return (
            <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                Item not found.
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Page Header */}
            <div className="flex items-center gap-3 bg-white px-6 py-4 border-b border-gray-200 shrink-0">
                <button
                    onClick={() => router.back()}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-500"
                >
                    <HiArrowLeft className="text-lg" />
                </button>
                <div>
                    <h1 className="text-base font-semibold text-support-text">Job Details</h1>
                    <p className="text-xs text-gray-400">{item.fabRef} · {item.description}</p>
                </div>
            </div>

            {/* Body — stacked on mobile, two columns on md+ */}
            <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden overflow-y-auto">

                {/* ── Left Panel — full width on mobile, fixed sidebar on md+ ── */}
                <div className="w-full md:w-72 md:shrink-0 border-b md:border-b-0 md:border-r border-gray-200 bg-[#FAFAFA] md:flex md:flex-col md:overflow-hidden">
                    <div className="md:overflow-y-auto md:flex-1 p-6 space-y-6">

                        {/* Slab smith */}
                        <div>
                            <h2 className="text-base font-semibold text-support-text mb-3">Job Details</h2>
                            <p className="text-xs text-gray-400 mb-0.5">Slab smith used?</p>
                            <p className="text-sm font-semibold text-support-text">
                                {item.slabSmithUsed ? "Yes" : "No"}
                            </p>
                        </div>

                        {/* Drafting Notes */}
                        <div>
                            <h3 className="text-sm font-semibold text-support-text mb-3">Drafting notes</h3>
                            <div className="space-y-4">
                                {item.draftingNotes.map((note) => (
                                    <div key={note.id} className="flex gap-2.5">
                                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0 uppercase">
                                            {note.author.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-xs text-gray-600 leading-relaxed">{note.text}</p>
                                            <p className="text-[11px] text-gray-400 mt-1">
                                                {note.author} · {note.timeAgo}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Right Panel (scrollable content) ── */}
                <div className="flex-1 md:overflow-y-auto p-6 space-y-6 bg-white">

                    {/* FAB Header */}
                    <div>
                        <h2 className="text-lg font-bold text-support-text">{item.fabRef}</h2>
                        <p className="text-sm text-gray-400">{item.description}</p>
                    </div>

                    {/* Details Grid */}
                    <div className="bg-white rounded-xl  p-6">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5">
                            <DetailField label="Job #" value={item.jobNo} />
                            <DetailField label="FAB type" value={item.fabType} />
                            <DetailField label="FAB type" value={item.fabType} />
                            <DetailField label="Account" value={item.account} />
                            <DetailField label="Area (s)" value={item.area} />

                            <DetailField label="Stone color" value={item.stoneColor} />
                            <DetailField label="Stone type" value={item.stoneType} />
                            <DetailField label="Stone thickness" value={item.stoneThickness} />
                            <DetailField label="Edge" value={item.edge} />
                            <DetailField label="WJ LinFt" value={item.wjLinFt} />

                            <DetailField label="No. of pieces" value={item.pieces} />
                            <DetailField label="Total Sq Ft" value={item.totalSqFt} />
                            <DetailField label="Edge L.F." value={item.edgeLF} />
                            <DetailField label="CNC LinFt" value={item.cncLinFt} />
                            <DetailField label="Miter LinFt" value={item.miterLinFt} />
                        </div>
                    </div>
                    <div className="border-b border-gray-200 w-full">

                    </div>

                    {/* Uploaded Files */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h3 className="text-sm font-semibold text-support-text mb-4">Uploaded files</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {item.uploadedFiles.map((file) => (
                                <div
                                    key={file.id}
                                    className="border border-gray-200 rounded-xl p-4 flex flex-col gap-2"
                                >
                                    <FileIcon type={file.type} />
                                    <p className="text-xs font-medium text-support-text truncate">{file.name}</p>
                                    <p className="text-xs text-gray-400">{file.size}</p>
                                    <button className="text-xs font-semibold text-primary hover:underline text-left mt-auto">
                                        Open file
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer — Schedule button */}
            <div className="shrink-0 flex justify-end px-6 py-4 bg-white border-t border-gray-200">
                <button
                    onClick={() => setScheduleOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
                >
                    Schedule for cutting
                </button>
            </div>

            <ScheduleCuttingModal
                open={scheduleOpen}
                onClose={() => setScheduleOpen(false)}
                fabRef={item.fabRef}
                description={item.description}
            />
        </div>
    );
}



