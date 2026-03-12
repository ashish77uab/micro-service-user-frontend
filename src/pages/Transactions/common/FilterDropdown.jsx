import { Filter } from "lucide-react";
import { useState } from "react";

export const FilterDropdown = ({ selectedPurpose, onPurposeChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const PURPOSE_OPTIONS = [
    { value: 'all', label: 'All Purposes' },
    { value: 'GameBet', label: 'Game Bet' },
    { value: 'GameWin', label: 'Game Win' },
    { value: 'GameRefund', label: 'Game Refund' },
    { value: 'EarlyPaid', label: 'Early Paid' }
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center w-full cursor-pointer gap-2 px-4 py-2 bg-input border border-border rounded-lg hover:bg-state-hover transition-colors"
      >
        <Filter className="w-4 h-4 text-gray-to-white-600" />
        <span className="text-sm font-medium text-gray-to-white-700">
          {PURPOSE_OPTIONS.find(opt => opt.value === selectedPurpose)?.label}
        </span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute w-full  right-0 mt-2 w-56 bg-input border border-border rounded-lg shadow-lg z-20">
            <div className="p-2">
              {PURPOSE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onPurposeChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full cursor-pointer text-left px-3 py-2 rounded-md text-sm transition-colors ${selectedPurpose === option.value
                    ? 'bg-muted text-gray-to-white-700 font-medium'
                    : 'text-gray-to-white-700 hover:bg-state-hover'
                    }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
export const YearFilterDropdown = ({ selectedYear, onYearChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 2 }, (_, i) => currentYear + i);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center cursor-pointer gap-2 px-4 py-2 bg-input border border-border rounded-lg hover:bg-state-hover transition-colors min-w-[120px]"
      >
        <Filter className="w-4 h-4 text-gray-to-white-600" />
        <span className="text-sm font-medium text-gray-to-white-700">
          {selectedYear || 'All Years'}
        </span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute w-full right-0 mt-2 w-40 bg-input border border-border rounded-lg shadow-lg z-20">
            <div className="p-2">
              <button
                onClick={() => {
                  onYearChange(null);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${!selectedYear
                  ? 'bg-muted text-gray-to-white-700 font-medium'
                  : 'text-gray-to-white-700 hover:bg-state-hover'
                  }`}
              >
                All Years
              </button>
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => {
                    onYearChange(year);
                    setIsOpen(false);
                  }}
                  className={`w-full cursor-pointer text-left px-3 py-2 rounded-md text-sm transition-colors ${selectedYear === year
                    ? 'bg-muted text-gray-to-white-700 font-medium'
                    : 'text-gray-to-white-700 hover:bg-state-hover'
                    }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// Month Filter Dropdown Component
export const MonthFilterDropdown = ({ selectedMonth, onMonthChange, disabled, selectedYear }) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1

  const MONTHS = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' }
  ];
  const isFutureMonth = (monthValue) => {
    if (!selectedYear) return false;
    if (selectedYear > currentYear) return true;
    if (selectedYear === currentYear && monthValue > currentMonth) return true;
    return false;
  };
  return (
    <div className="relative">
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`flex w-full items-center cursor-pointer gap-2 px-4 py-2 border rounded-lg transition-colors min-w-[140px] ${disabled
          ? 'bg-input border-border text-gray-400 cursor-not-allowed'
          : 'bg-input border-border hover:bg-state-hover text-gray-to-white-700'
          }`}
      >
        <Filter className="w-4 h-4" />
        <span className="text-sm font-medium">
          {selectedMonth ? MONTHS.find(m => m.value === selectedMonth)?.label : 'All Months'}
        </span>
      </button>

      {isOpen && !disabled && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute w-full right-0 mt-2 w-44 bg-input border border-border rounded-lg shadow-lg z-20 max-h-80 overflow-y-auto">
            <div className="p-2">
              <button
                onClick={() => {
                  onMonthChange(null);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${!selectedMonth
                  ? 'bg-muted text-gray-to-white-700 font-medium'
                  : 'text-gray-to-white-700 hover:bg-state-hover'
                  }`}
              >
                All Months
              </button>
              {MONTHS.map((month) => {
                const isFuture = isFutureMonth(month.value);
                // const hasNoData = availableMonths.length > 0 && !availableMonths.includes(month.value);
                const isDisabled = isFuture;

                return (
                  <button
                    key={month.value}
                    onClick={() => {
                      if (!isDisabled) {
                        onMonthChange(month.value);
                        setIsOpen(false);
                      }
                    }}
                    disabled={isDisabled}
                    className={`w-full  text-left px-3 py-2 rounded-md text-sm transition-colors ${isDisabled
                      ? 'text-gray-300 cursor-not-allowed bg-disabled'
                      : selectedMonth === month.value
                        ? 'bg-muted text-gray-to-white-700 font-medium'
                        : 'text-gray-to-white-700 hover:bg-state-hover'
                      }`}
                  >
                    {month.label}
                    {isFuture && <span className="ml-2 text-xs">(Future)</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
