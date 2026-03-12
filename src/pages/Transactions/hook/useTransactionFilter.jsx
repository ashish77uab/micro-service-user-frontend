
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTransactionsList } from "../../../redux/thunk/transactions.thunk";
import { PER_PAGE } from "../../../socket/config";

export const useTransactionFilter = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPurpose, setSelectedPurpose] = useState('all');
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);

  const dispatch = useDispatch();
  const { getTransactions } = useSelector(state => state.transactions);


  useEffect(() => {
    const params = {
      page: currentPage,
      limit: PER_PAGE
    };

    if (selectedPurpose !== 'all') {
      params.purpose = selectedPurpose;
    }

    if (selectedYear) {
      params.year = selectedYear;
    }

    if (selectedMonth) {
      params.month = selectedMonth;
    }

    dispatch(getTransactionsList(params));
  }, [currentPage, selectedPurpose, selectedYear, selectedMonth, dispatch]);
  const paginationData = getTransactions?.pagination ? {
    currentPage: parseInt(getTransactions.pagination.currentPage),
    itemsPerPage: parseInt(getTransactions.pagination.itemsPerPage),
    totalItems: getTransactions.pagination.totalItems,
    totalPages: getTransactions.pagination.totalPages
  } : null;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePurposeChange = (purpose) => {
    setSelectedPurpose(purpose);
    setCurrentPage(1);
  };

  const handleYearChange = (year) => {
    setSelectedYear(year);
    // Reset month when year changes
    if (!year) {
      setSelectedMonth(null);
    }
    setCurrentPage(1);
  };

  const handleMonthChange = (month) => {
    setSelectedMonth(month);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedPurpose('all');
    setSelectedYear(null);
    setSelectedMonth(null);
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedPurpose !== 'all' || selectedYear || selectedMonth;

  return {
    transactions: getTransactions,
    paginationData,
    handlePurposeChange,
    handlePageChange,
    handleYearChange,
    handleMonthChange,
    clearAllFilters,
    selectedPurpose,
    selectedYear,
    selectedMonth,
    // getTransactionsLoading,
    setSelectedPurpose,
    setCurrentPage,
    hasActiveFilters,
  };
};