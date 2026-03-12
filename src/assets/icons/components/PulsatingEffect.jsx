const LiveStatus = ({ label = "Live", size = "md" , className }) => {
    const sizes = {
        sm: { dot: "h-2 w-2", ring: "h-5 w-5", text: "text-xs" },
        md: { dot: "h-3 w-3", ring: "h-7 w-7", text: "text-sm" },
        lg: { dot: "h-4 w-4", ring: "h-9 w-9", text: "text-base" },
    };

    const s = sizes[size] || sizes.md;

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className="relative flex items-center justify-center">
                {/* Outer ping ring */}
                <span
                    className={`${s.ring} absolute rounded-full bg-red-500/20 animate-ping`}
                />

                {/* Soft pulse ring */}
                <span
                    className={`${s.ring} absolute rounded-full bg-red-500/10 animate-pulse`}
                />

                {/* Solid live dot */}
                <span
                    className={`${s.dot} relative rounded-full bg-red-500 shadow-[0_0_10px_3px_rgba(239,68,68,0.6)]`}
                />
            </div>

            <span
                className={`${s.text} font-semibold tracking-wide uppercase text-foreground`}
            >
                {label}
            </span>
        </div>
    );
};

export default LiveStatus;
