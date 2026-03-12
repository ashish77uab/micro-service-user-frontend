import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MyTransactionsList } from "../../../redux/thunk/transactions.thunk";
import { DollarSign } from "lucide-react";
import { CustomBadge } from "../../../components/common/CustomBadge/CustomBadge";
import {  formatDateWithTime } from "../../../constants/utility";
const statusStyleMap = {
  completed: "bg-green-100 text-green-800 border-green-200",
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  failed: "bg-red-100 text-red-800 border-red-200",
};

const statusLabelMap = {
  completed: "Completed",
  pending: "Pending",
  failed: "Failed",
};

const columns = [
  {
    header: "SNo",
    // key: "id",
    align: "left",
    render: (row, idx) => (
      <span className="font-mono  font-medium">{idx + 1}</span>
    ),
  },
  {
    header: "Transaction ID",
    key: "id",
    align: "left",
    render: (row) => (
      <span className="font-mono tfont-medium">#{row.id}</span>
    ),
  },
  {
    header: "Purpose",
    key: "purpose",
    align: "left",
    render: (row) => (
      <div className="flex items-center gap-2">
        {/* <DollarSign className="w-4 h-4 text-teal-600" /> */}
        <span className="font-medium">{row.purpose}</span>
      </div>
    ),
  },
  {
    header: "Status",
    key: "status",
    align: "left",
    render: (row) => (
      <CustomBadge
        value={row.status}
        styleMap={statusStyleMap}
        labelMap={statusLabelMap}
        variant="rounded-full"
        showIcon={false}
      />
    ),
  },

  {
    header: "Amount",
    key: "amount",
    align: "right",
    render: (row) => (
      <span className="font-bold text-green-600">+{row.amount.toFixed(2)}</span>
    ),
  },
  {
    header: "Date & Time",
    key: "createdAt",
    align: "right",
    render: (row) => {
      const date = new Date(row.createdAt);
      return (
        <div className="text-gray-to-white-600 text-right">
          <div className="font-medium">
            {formatDateWithTime(date)}
          </div>

        </div>
      );
    },
  },
];
const useTranslation = () => {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPurpose, setSelectedPurpose] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const { myTransactions, myTransactionsLoading } = useSelector(
    (state) => state.transactions
  );

  // useEffect(() => {
  //   dispatch(MyTransactionsList());
  // }, [dispatch]);

  useEffect(() => {
    const params = { page: currentPage, perPage: 15 };
    if (selectedPurpose !== "all") params.purpose = selectedPurpose;
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    dispatch(MyTransactionsList(params));
  }, [currentPage, selectedPurpose, startDate, endDate, dispatch]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePurposeChange = (purpose) => {
    setSelectedPurpose(purpose);
    setCurrentPage(1);
  };

  const handleStartDateChange = (date) => {
    setStartDate(date || null);
    setCurrentPage(1);
  };

  const handleEndDateChange = (date) => {
    setEndDate(date || null);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedPurpose("all");
    setStartDate(null);
    setEndDate(null);
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedPurpose !== "all" || startDate || endDate;

  const paginationData = myTransactions?.pagination
    ? {
      currentPage: myTransactions?.pagination?.currentPage,
      itemsPerPage: myTransactions?.pagination?.itemsPerPage,
      totalItems: myTransactions?.pagination?.totalItems,
      totalPages: myTransactions?.pagination?.totalPages,
    }
    : null;

  return {
    transaction: myTransactions,
    columns,
    myTransactionsLoading,
    paginationData,
    hasActiveFilters,
    clearAllFilters,
    handleEndDateChange,
    handleStartDateChange,
    handlePageChange,
    handlePurposeChange,
    startDate,
    endDate,
    selectedPurpose,
  };
};
export default useTranslation;
