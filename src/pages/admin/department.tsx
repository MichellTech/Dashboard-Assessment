import { HiOfficeBuilding } from "react-icons/hi";

export default function DepartmentsPage() {
    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex flex-col bg-white py-6 lg:py-8 px-6 border-b border-gray-200">
                <h1 className="text-base md:text-lg xl:text-2xl 2xl:text-3xl font-semibold text-support-text">
                    Departments
                </h1>
                <p className="text-xs md:text-sm xl:text-base text-gray-400">
                    Manage and organise company departments
                </p>
            </div>

            {/* Empty state */}
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center p-10">
                <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary">
                    <HiOfficeBuilding size={36} />
                </div>
                <div>
                    <h2 className="text-lg font-semibold text-support-text">No departments yet</h2>
                    <p className="text-sm text-gray-400 mt-1 max-w-xs">
                        Departments you create will appear here. Start by adding your first department.
                    </p>
                </div>
            </div>
        </div>
    );
}
