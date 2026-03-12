import React from "react";
import useTranslation from "./hooks/useTransaction";
import { CustomTable } from "../../components/common/CustomTable/CustomTable";
import { FilterItems } from "./common/FilterDropdown";

const MyTransactions = () => {
  const {
    transaction,
    columns,
    myTransactionsLoading,
    paginationData,
    clearAllFilters,
    handleEndDateChange,
    handlePageChange,
    handlePurposeChange,
    handleStartDateChange,
    hasActiveFilters,
    startDate,
    endDate,
    selectedPurpose,
  } = useTranslation();

  return (
    <div className="min-h-screen bg-profile-pages py-8 px-4">
      <div className="max-w-[90rem] mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-to-white-900 mb-2">
            Transactions
          </h1>
          <p className="text-gray-to-white-600">View and manage your transactions</p>
        </div>

        <FilterItems
          clearAllFilters={clearAllFilters}
          endDate={endDate}
          handleEndDateChange={handleEndDateChange}
          handlePurposeChange={handlePurposeChange}
          handleStartDateChange={handleStartDateChange}
          hasActiveFilters={hasActiveFilters}
          selectedPurpose={selectedPurpose}
          startDate={startDate}
        />

        <CustomTable
          columns={columns}
          data={transaction?.transactions || []}
          loading={myTransactionsLoading}
          pagination={paginationData}
          onPageChange={handlePageChange}
          emptyMessage="No transactions found"
        />
      </div>
    </div>
  );
};

export default MyTransactions;
