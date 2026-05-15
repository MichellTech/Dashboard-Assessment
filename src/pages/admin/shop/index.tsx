import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/router";
import DataTable from "@/components/shared/DataTable";
import ShopToolbar from "@/components/admin/shop/ShopToolbar";
import { shopData, ShopItem, dateRanges } from "@/utils/shopData";
import ShopIndexSkeleton from "@/components/admin/shop/ShopIndexSkeleton";

const columns = [
    {
        key: "fabType",
        label: "FAB Type",
        sortable: true,
        render: (item: ShopItem) => (
            <span className="flex items-center gap-2">
                {item.fabType}
                {item.isNew && (
                    <span className="text-[10px] font-semibold bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
                        New
                    </span>
                )}
            </span>
        ),
    },
    { key: "fabId", label: "FAB ID", sortable: true },
    { key: "jobNo", label: "Job No", sortable: true },
    { key: "pieces", label: "No. of Pieces" },
    { key: "totalSqFt", label: "Total Sq Ft" },
    {
        key: "wjTimeMinutes",
        label: "WJ Time (Minutes)",
        render: (item: ShopItem) =>
            item.wjTimeMinutes != null ? item.wjTimeMinutes : "-",
    },
    {
        key: "confirmed",
        label: "Confirmed",
        render: (item: ShopItem) =>
            item.confirmed
                ? new Date(item.confirmed).toLocaleDateString("en-US")
                : "-",
    },
    {
        key: "revenue",
        label: "Revenue",
        sortable: true,
        render: (item: ShopItem) =>
            item.revenue != null
                ? `$${item.revenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                : "-",
    },
    {
        key: "gp",
        label: "GP",
        render: (item: ShopItem) =>
            item.gp != null
                ? `$${item.gp.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                : "-",
    },
    {
        key: "fpComplete",
        label: "FP Complete",
        render: (item: ShopItem) => {
            if (!item.fpComplete) return "No";
            return new Date(item.fpComplete).toLocaleDateString("en-US");
        },
    },
];

function exportCSV(data: ShopItem[]) {
    const headers = [
        "FAB Type", "FAB ID", "Job No", "Pieces", "Total Sq Ft",
        "WJ Time (min)", "Confirmed", "Revenue", "GP", "FP Complete", "Date", "Sales Person",
    ];
    const rows = data.map((r) => [
        r.fabType, r.fabId, r.jobNo, r.pieces, r.totalSqFt,
        r.wjTimeMinutes ?? "",
        r.confirmed ?? "",
        r.revenue ?? "",
        r.gp ?? "",
        r.fpComplete ?? "",
        r.date,
        r.salesPerson,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shop-data.csv";
    a.click();
    URL.revokeObjectURL(url);
}

export default function ShopPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [dateRange, setDateRange] = useState("");
    const [fabType, setFabType] = useState("");
    const [salesPerson, setSalesPerson] = useState("");

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(t);
    }, []);

    const filtered = useMemo(() => {
        const range = dateRanges.find((r) => r.label === dateRange);
        return shopData.filter((item) => {
            const q = search.toLowerCase();
            if (
                q &&
                !String(item.fabId).includes(q) &&
                !String(item.jobNo).includes(q) &&
                !item.fabType.toLowerCase().includes(q)
            )
                return false;
            if (fabType && item.fabType !== fabType) return false;
            if (salesPerson && item.salesPerson !== salesPerson) return false;
            if (range && (item.date < range.start || item.date > range.end)) return false;
            return true;
        });
    }, [search, fabType, salesPerson, dateRange]);

    if (loading) return <ShopIndexSkeleton />;

    return (
        <div>
            {/* Header */}
            <div className="flex flex-col bg-white py-6 lg:py-8 px-6 border-b border-gray-200">
                <h1 className="text-base md:text-lg xl:text-2xl 2xl:text-3xl font-semibold text-support-text">
                    Shop
                </h1>
                <p className="text-xs md:text-sm xl:text-base text-gray-400">
                    View shop status list and cutting processes
                </p>
            </div>

            {/* Table Section */}
            <div className="p-6">
                <ShopToolbar
                    search={search}
                    onSearchChange={setSearch}
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    fabType={fabType}
                    onFabTypeChange={setFabType}
                    salesPerson={salesPerson}
                    onSalesPersonChange={setSalesPerson}
                    onExportCSV={() => exportCSV(filtered)}
                />

                <DataTable
                    columns={columns}
                    data={filtered}
                    rowsPerPage={10}
                    onRowAction={(item) => router.push(`/admin/shop/${item.id}`)}
                    groupByDate={(item) => item.date}
                    formatGroupLabel={(date) =>
                        new Date(date).toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                        }).toUpperCase()
                    }
                />
            </div>
        </div>
    );
}

