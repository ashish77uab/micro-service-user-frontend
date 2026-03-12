import { useDropdown } from "@heroui/react";
import { FILTER_OPTIONS } from "../../../pages/Transactions/hook/useTransactionFilter";

const CheckboxDropdown = ({ selectedFilters, onToggleFilter }) => {
    const { isOpen, toggle, close } = useDropdown();
    const selectedLabel = selectedFilters.length === 1 
      ? FILTER_OPTIONS.find(opt => opt.id === selectedFilters[0])?.label || 'Deposits'
      : 'Multiple Selected';
  
    return (
      <div className="relative">
        <button
          onClick={toggle}
          className="w-full px-5 py-3 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-between hover:border-gray-400 transition-all focus:outline-none focus:border-gray-500 text-left"
        >
          <span className="text-sm font-medium text-gray-800">
            {selectedLabel}
          </span>
          <ChevronDown 
            className={`w-5 h-5 text-gray-600 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
  
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={close}
            />
            <div className="absolute top-full right-0 mt-2 w-64 bg-white border-2 border-gray-200 rounded-lg shadow-xl z-20 overflow-hidden max-h-96 overflow-y-auto">
              {FILTER_OPTIONS.map((filter) => (
                <label
                  key={filter.id}
                  className="flex items-center px-5 py-3 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer last:border-b-0"
                >
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(filter.id)}
                      onChange={() => onToggleFilter(filter.id)}
                      className="w-5 h-5 border-2 border-yellow-400 rounded appearance-none cursor-pointer checked:bg-yellow-400 checked:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-1"
                    />
                    {selectedFilters.includes(filter.id) && (
                      <svg
                        className="absolute w-5 h-5 text-gray-900 pointer-events-none"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="ml-3 text-sm text-gray-800 select-none font-medium">
                    {filter.label}
                  </span>
                </label>
              ))}
            </div>
          </>
        )}
      </div>
    );
  };
  
  export default CheckboxDropdown