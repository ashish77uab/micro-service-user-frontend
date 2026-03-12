
import {
  FilterDropdown,
  YearFilterDropdown,
  MonthFilterDropdown,
} from "./common/FilterDropdown";
import { CustomTable } from "../../components/common/CustomTable/CustomTable";
import { X } from "lucide-react";
import { useTransactionFilter } from "./hook/useTransactionFilter";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import { LineupTransactionTable } from "../../components/common/LineupTransactionTable/LineupTransactionTable";

export default function TransactionLog() {
  const {
    transactions,
    // columns,
    // getTransactionsLoading,
    handlePageChange,
    handlePurposeChange,
    handleYearChange,
    handleMonthChange,
    clearAllFilters,
    paginationData,
    selectedPurpose,
    selectedYear,
    selectedMonth,
    hasActiveFilters,
  } = useTransactionFilter();

  return (
    <div className="min-h-screen  bg-profile-pages py-8 px-4">
      <div className="max-w-[90rem] mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-to-white-900 mb-2">
           Lineup Transactions
          </h1>
          <p className="text-gray-to-white-600">
            View and manage your lineup transactions
          </p>
        </div>

        <div className="mb-6">
          <div className="flex flex-col gap-4 mb-4">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <span className="text-sm font-medium text-gray-to-white-700">
                Filters:
              </span>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
                <div className="flex flex-col gap-1 flex-1 sm:flex-initial sm:min-w-[150px]">
                  <label className="text-xs text-gray-to-white-500 px-1">Purpose</label>
                  <FilterDropdown
                    selectedPurpose={selectedPurpose}
                    onPurposeChange={handlePurposeChange}
                  />
                </div>

                <div className="flex flex-col gap-1 flex-1 sm:flex-initial sm:min-w-[150px]">
                  <label className="text-xs text-gray-to-white-500 px-1">Year</label>
                  <YearFilterDropdown
                    selectedYear={selectedYear}
                    onYearChange={handleYearChange}
                  />
                </div>

                <div className="flex flex-col gap-1 flex-1 sm:flex-initial sm:min-w-[150px]">
                  <label className="text-xs text-gray-to-white-500 px-1">Month</label>
                  <MonthFilterDropdown
                    selectedMonth={selectedMonth}
                    onMonthChange={handleMonthChange}
                    disabled={!selectedYear}
                    selectedYear={selectedYear}
                  />
                </div>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex justify-start md:justify-end">
                <CustomButton
                  onClick={clearAllFilters}
                  className="!flex !flex-row !items-center cursor-pointer gap-2 px-4 py-2 text-sm text-gray-to-white-600 hover:text-gray-to-white-900 border border-gray-300 rounded-lg hover:bg-state-hover transition-colors w-full sm:w-auto justify-center"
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
              {selectedPurpose !== "all" && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-teal-100 text-teal-700 rounded-md text-xs">
                  Purpose: {selectedPurpose}
                </span>
              )}
              {selectedYear && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs">
                  Year: {selectedYear}
                </span>
              )}
              {selectedMonth && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs">
                  Month:{" "}
                  {new Date(2000, selectedMonth - 1).toLocaleString("en-US", {
                    month: "long",
                  })}
                </span>
              )}
            </div>
          )}
        </div>

         <LineupTransactionTable 
          data={transactions?.data}
          pagination={paginationData}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}