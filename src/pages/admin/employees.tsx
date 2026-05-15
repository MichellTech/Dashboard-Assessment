import { HiUserGroup } from "react-icons/hi";

export default function EmployeesPage() {
    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex flex-col bg-white py-6 lg:py-8 px-6 border-b border-gray-200">
                <h1 className="text-base md:text-lg xl:text-2xl 2xl:text-3xl font-semibold text-support-text">
                    Employees
                </h1>
                <p className="text-xs md:text-sm xl:text-base text-gray-400">
                    View and manage your workforce
                </p>
            </div>

            {/* Empty state */}
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center p-10">
                <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary">
                    <HiUserGroup size={36} />
                </div>
                <div>
                    <h2 className="text-lg font-semibold text-support-text">No employees found</h2>
                    <p className="text-sm text-gray-400 mt-1 max-w-xs">
                        Employee records will show up here once they have been added to the system.
                    </p>
                </div>
            </div>
        </div>
    );
}
