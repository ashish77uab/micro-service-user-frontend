
const NavSection = ({
  title = "",
  items = [],
  className,
  NavLinkClass,
  labelClass,
  NavLinkWrapper,
}) => {
  return (
    <div className={`mb-2.5 relative z-10 ${className || ""}`}>
      {title !== "hidden" && <h2 className="text-teal-600 text-lg font-semibold mb-2 pl-4">{title}</h2>}

      <div className={`flex flex-col ${NavLinkWrapper || ""}`}>
        {items.map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={() => item.onClick && item.onClick()}
            className={`relative group flex items-center gap-3.5 cursor-pointer text-base font-medium px-4 py-2 rounded-lg transition-colors
              ${item.active ? "bg-[#35C5CD] text-foreground" : "text-[#989898] hover:bg-[#35C5CD]"}
              focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500
              ${NavLinkClass || ""}`}
            aria-current={item.active ? "page" : undefined}
          >
            {item.icon && <span className="w-5 h-5 text-current">{item.icon}</span>}
            <span className={`${labelClass || ""}`}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default NavSection
