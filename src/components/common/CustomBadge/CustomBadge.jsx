export const CustomBadge = ({ 
    value, 
    styleMap = {}, 
    labelMap = {}, 
    iconMap = {},
    defaultStyle = 'bg-gray-100 text-gray-800 border-gray-200',
    transform = (val) => val,
    variant = 'rounded-full', // 'rounded-full' | 'rounded-md' | 'rounded-lg'
    showIcon = false
  }) => {
    const style = styleMap[value] || defaultStyle;
    const label = labelMap[value] || transform(value);
    const Icon = iconMap[value];
  
    return (
      <span className={`inline-flex items-center gap-2 px-3 py-1 ${variant} text-xs font-semibold border ${style}`}>
        {showIcon && Icon && <Icon className="w-4 h-4" />}
        {label}
      </span>
    );
  };