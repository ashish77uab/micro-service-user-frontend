
export const CustomToggle = ({ autoAccept, onToggle, showText }) => {

    return (
        <div className={`flex items-center ${showText ? "gap-3" : ""}  `}>
            <div className="relative cursor-pointer" onClick={onToggle}>
                <div
                    className={`w-10 h-6 rounded-full shadow-inner transition-colors duration-200 ${autoAccept ? "bg-[#4ECDC4]" : "bg-gray-300"
                        }`}
                >
                    <div
                        className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-200 ${autoAccept ? "translate-x-5" : "translate-x-1"
                            }`}
                    />
                </div>
            </div>
            <span
                className="text-sm text-sub-accent-foreground  flex items-center gap-1 cursor-pointer select-none"
            >
                {showText}
            </span>
        </div>
    );
};