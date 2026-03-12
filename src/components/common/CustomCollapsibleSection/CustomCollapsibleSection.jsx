import { ChevronDown, ChevronUp } from "lucide-react";

export const CustomCollapsibleSection = ({ title, isExpanded, onToggle, children }) => (
    <div className="mb-4 border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
      <button
        onClick={onToggle}
        className="w-full cursor-pointer px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-600" />
        )}
      </button>
      {isExpanded && <div className="px-6 py-5 bg-white">{children}</div>}
    </div>
  );