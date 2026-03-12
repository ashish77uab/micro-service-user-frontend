// import { Filter, X } from "lucide-react";
// import { useState } from "react";
// import CustomDatePicker from "../../../components/common/CustomDatePicker/CustomDatePicker";
// import CustomButton from "../../../components/common/CustomButton/CustomButton";

// export const PurposeFilterDropdown = ({ selectedPurpose, onPurposeChange }) => {
//     const [isOpen, setIsOpen] = useState(false);

//     const PURPOSE_OPTIONS = [
//       { value: 'all', label: 'All Purposes' },
//       { value: 'Deposit', label: 'Deposit' },
//       { value: 'Withdraw', label: 'Withdraw' }
//     ];

//     return (
//       <div className="relative">
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="flex items-center cursor-pointer gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//         >
//           <Filter className="w-4 h-4 text-gray-600" />
//           <span className="text-sm font-medium text-gray-700">
//             {PURPOSE_OPTIONS.find(opt => opt.value === selectedPurpose)?.label}
//           </span>
//         </button>

//         {isOpen && (
//           <>
//             <div 
//               className="fixed inset-0 z-10" 
//               onClick={() => setIsOpen(false)}
//             />
//             <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
//               <div className="p-2">
//                 {PURPOSE_OPTIONS.map((option) => (
//                   <button
//                     key={option.value}
//                     onClick={() => {
//                       onPurposeChange(option.value);
//                       setIsOpen(false);
//                     }}
//                     className={`w-full cursor-pointer text-left px-3 py-2 rounded-md text-sm transition-colors ${
//                       selectedPurpose === option.value
//                         ? 'bg-teal-50 text-teal-700 font-medium'
//                         : 'text-gray-700 hover:bg-gray-50'
//                     }`}
//                   >
//                     {option.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     );
//   };

// export const DateInput = ({ value, onChange, placeholder = "dd/mm/yyyy" }) => {
//     return (
//       <input
//         type="date"
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
//       />
//     );
//   };

// export const FilterItems = ({
//   hasActiveFilters,
//   clearAllFilters,
//   handlePurposeChange,
//   selectedPurpose,
//   endDate,
//   handleEndDateChange,
//   startDate,
//   handleStartDateChange
// }) => {

//   return (
//     <div className="mb-6">
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center gap-4 flex-wrap">
//           <span className="text-sm font-medium text-gray-700">
//             Filters:
//           </span>

//           {/* Start Date Filter */}
//           <div className="flex flex-col gap-1">
//             <label className="text-xs text-gray-500 px-1">Start Date</label>
//             <CustomDatePicker
//               key={`start-${startDate ?? 'empty'}`}
//               value={startDate ?? ""}
//               onChange={handleStartDateChange}
//               placeholder="mm/dd/yyyy"
//             />
//           </div>

//           {/* End Date Filter */}
//           <div className="flex flex-col gap-1">
//             <label className="text-xs text-gray-500 px-1">End Date</label>
//             <CustomDatePicker
//                key={`end-${endDate ?? 'empty'}`}
//                value={endDate ?? ""}
//               onChange={handleEndDateChange}
//               placeholder="mm/dd/yyyy"
//             />
//           </div>

//           {/* Purpose Filter */}
//           <div className="flex flex-col gap-1">
//             <label className="text-xs text-gray-500 px-1">Purpose</label>
//             <PurposeFilterDropdown
//               selectedPurpose={selectedPurpose}
//               onPurposeChange={handlePurposeChange}
//             />
//           </div>
//         </div>

//         {/* Clear All Filters Button */}
//         {hasActiveFilters && (
//          <CustomButton
//          onClick={clearAllFilters}
//          className="!flex !flex-row !items-center cursor-pointer gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//          classChildren="flex-row items-center gap-2"
//        >
//          <X className="w-4 h-4" />
//          Clear All Filters
//        </CustomButton>
//         )}
//       </div>

//       {/* Active Filters Display */}
//       {hasActiveFilters && (
//         <div className="flex items-center gap-2 flex-wrap">
//           <span className="text-xs text-gray-500">Active filters:</span>

//           {startDate && (
//             <span className="inline-flex items-center gap-1 px-2 py-1 bg-teal-100 text-teal-700 rounded-md text-xs">
//               Start Date: {new Date(startDate).toLocaleDateString('en-US', {
//                 month: 'short',
//                 day: 'numeric',
//                 year: 'numeric'
//               })}
//             </span>
//           )}

//           {endDate && (
//             <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs">
//               End Date: {new Date(endDate).toLocaleDateString('en-US', {
//                 month: 'short',
//                 day: 'numeric',
//                 year: 'numeric'
//               })}
//             </span>
//           )}

//           {selectedPurpose !== "all" && (
//             <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs">
//               Purpose: {selectedPurpose}
//             </span>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };
import { Filter, X } from "lucide-react";
import { useState } from "react";
import CustomDatePicker from "../../../components/common/CustomDatePicker/CustomDatePicker";
import CustomButton from "../../../components/common/CustomButton/CustomButton";

export const PurposeFilterDropdown = ({ selectedPurpose, onPurposeChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const PURPOSE_OPTIONS = [
    { value: 'all', label: 'All Purposes' },
    { value: 'Deposit', label: 'Deposit' },
    { value: 'Withdraw', label: 'Withdraw' }
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center cursor-pointer gap-2 px-4 py-2 bg-input border border-border rounded-lg hover:bg-state-hover-dark transition-colors w-full justify-center sm:justify-start"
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
          <div className="absolute w-full right-0 mt-2 w-56 bg-input border border-border rounded-lg shadow-lg z-20">
            <div className="p-2">
              {PURPOSE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onPurposeChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full cursor-pointer text-left px-3 py-2 rounded-md text-sm transition-colors ${selectedPurpose === option.value
                    ? 'bg-sub-accent text-gray-to-white-600 font-medium'
                    : 'text-gray-to-white-700 hover:bg-muted'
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

export const DateInput = ({ value, onChange, placeholder = "dd/mm/yyyy" }) => {
  return (
    <input
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
    />
  );
};

export const FilterItems = ({
  hasActiveFilters,
  clearAllFilters,
  handlePurposeChange,
  selectedPurpose,
  endDate,
  handleEndDateChange,
  startDate,
  handleStartDateChange
}) => {

  return (
    <div className="mb-6">
      <div className="flex flex-col gap-4 mb-4">
        {/* Filters Label and Dropdowns */}
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <span className="text-sm font-medium text-gray-to-white-700">
            Filters:
          </span>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            {/* Start Date Filter */}
            <div className="flex flex-col gap-1 flex-1 sm:flex-initial sm:min-w-[180px]">
              <label className="text-xs text-gray-500 px-1">Start Date</label>
              <CustomDatePicker
                key={`start-${startDate ?? 'empty'}`}
                fromYear={2020}
                value={startDate ?? ""}
                onChange={handleStartDateChange}
                placeholder="mm/dd/yyyy"
              />
            </div>

            {/* End Date Filter */}
            <div className="flex flex-col gap-1 flex-1 sm:flex-initial sm:min-w-[180px]">
              <label className="text-xs text-gray-500 px-1">End Date</label>
              <CustomDatePicker
                key={`end-${endDate ?? 'empty'}`}
                value={endDate ?? ""}
                onChange={handleEndDateChange}
                fromYear={2020}
                placeholder="mm/dd/yyyy"
              />
            </div>

            {/* Purpose Filter */}
            <div className="flex flex-col gap-1 flex-1 sm:flex-initial sm:min-w-[180px]">
              <label className="text-xs text-gray-500 px-1">Purpose</label>
              <PurposeFilterDropdown
                selectedPurpose={selectedPurpose}
                onPurposeChange={handlePurposeChange}
              />
            </div>
          </div>
        </div>

        {/* Clear All Filters Button */}
        {hasActiveFilters && (
          <div className="flex justify-start md:justify-end">
            <CustomButton
              onClick={clearAllFilters}
              className="!flex !flex-row !items-center cursor-pointer gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors w-full sm:w-auto justify-center"
              classChildren="flex-row items-center gap-2"
            >
              <X className="w-4 h-4" />
              Clear All Filters
            </CustomButton>
          </div>
        )}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-500">Active filters:</span>

          {startDate && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-teal-100 text-teal-700 rounded-md text-xs">
              Start Date: {new Date(startDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          )}

          {endDate && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs">
              End Date: {new Date(endDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          )}

          {selectedPurpose !== "all" && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs">
              Purpose: {selectedPurpose}
            </span>
          )}
        </div>
      )}
    </div>
  );
};