import { HiCog } from "react-icons/hi";

export default function SettingsPage() {
    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex flex-col bg-white py-6 lg:py-8 px-6 border-b border-gray-200">
                <h1 className="text-base md:text-lg xl:text-2xl 2xl:text-3xl font-semibold text-support-text">
                    Settings
                </h1>
                <p className="text-xs md:text-sm xl:text-base text-gray-400">
                    Configure your preferences and system options
                </p>
            </div>

            {/* Empty state */}
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center p-10">
                <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary">
                    <HiCog size={36} />
                </div>
                <div>
                    <h2 className="text-lg font-semibold text-support-text">Nothing configured yet</h2>
                    <p className="text-sm text-gray-400 mt-1 max-w-xs">
                        Settings and preferences will be available here once the configuration panel is set up.
                    </p>
                </div>
            </div>
        </div>
    );
}
