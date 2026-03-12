import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Receipt,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { Pagination } from "../CustomTable/CustomTable";
import moment from "moment";

export const LineupTransactionTable = ({
  data = [],
  loading = false,
  pagination = null,
  onPageChange = null,
}) => {
  const [expandedRows, setExpandedRows] = useState(new Set());

  const toggleRow = (id) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  // const formatDate = (dateString) => {
  //   const date = new Date(dateString);
  //   return date.toLocaleString("en-US", {
  //     month: "2-digit",
  //     day: "2-digit",
  //     year: "numeric",
  //     hour: "numeric",
  //     minute: "2-digit",
  //     hour12: true,
  //   });
  // };


  const formatDate = (date) => moment(date).format('DD MMM YYYY, hh:mm A');

  const formatAmount = (amount, purpose) => {
    const sign = ['GameWin', 'GameRefund', 'EarlyPaid'].includes(purpose) ? "+" : "-";
    return `${sign} ${Math.abs(amount).toFixed(2)}`;
  };

  const getActionLabel = (purpose) => {
    const labels = {
      GameBet: "Lineup placed",
      GameWin: "Lineup won",
      GameRefund: "Referral Bonus",
      Withdrawal: "Withdrawal",
      Deposit: "Deposit",
    };
    return labels[purpose] || purpose;
  };

  const getActionIcon = (purpose) => {
    const icons = {
      GameBet: Receipt,
      GameWin: TrendingUp,
      GameRefund: DollarSign,
    };
    const Icon = icons[purpose] || Receipt;
    return <Icon className="w-4 h-4" />;
  };

  const getMoreInfo = (transaction) => {
    if (transaction.lineup && transaction.lineup.picks) {
      return `${transaction.lineup.picks.length}-Pick ${transaction.lineup.payoutMode === "POWER" ? "Power" : "Flex"
        }`;
    }
    return "-";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 bg-white rounded-xl">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-20 bg-card rounded-xl">
        <p className="text-gray-500 text-lg font-medium">
          No transactions found
        </p>
      </div>
    );
  }
  const getSelectionType = (selectionType) => {
    const types = {
      more: "More than",
      less: "Less than",
    };
    return types[selectionType];
  };

  const getProjectionValue = (playerOdds, selectionType) => {
    const passValue =
      selectionType === "more"
        ? playerOdds?.oddMoreValue
        : playerOdds?.oddLessValue;
    return passValue;
  };

  return (
    <div className="bg-table rounded-xl shadow-sm border border-border overflow-hidden">
      <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-muted border-b border-border text-sm font-medium text-gray-to-white-500">
        <div className="col-span-3">Action</div>
        <div className="col-span-3">Time</div>
        <div className="col-span-3">More Info</div>
        <div className="col-span-3 text-right">Amount</div>
      </div>

      <div className="space-y-3 p-3">
        {data.map((transaction) => {
          const isExpanded = expandedRows.has(transaction.id);
          const hasLineup =
            transaction.lineup !== null && transaction.lineup.picks?.length > 0;
          const isWin = transaction.ledger.purpose === "GameWin";
          const isRefund = transaction.ledger.purpose === "GameRefund";
          const isEarlyPaid = transaction.ledger.purpose === "EarlyPaid";
          const isPositive = isWin || isRefund || isEarlyPaid;

          return (
            <div
              key={transaction.id}
              className="bg-table-rows rounded-lg overflow-hidden"
            >
              <div className="grid grid-cols-12 gap-4 px-6 py-5 hover:bg-state-hover transition-colors items-center">
                <div className="col-span-3 flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600">
                    {getActionIcon(transaction.ledger.purpose)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-to-white-900">
                      {getActionLabel(transaction.ledger.purpose)}
                    </span>
                    {hasLineup && (
                      <button
                        onClick={() => toggleRow(transaction.id)}
                        className="text-xs font-semibold cursor-pointer text-teal-600 hover:text-teal-700 flex items-center gap-1 mt-1 uppercase tracking-wide  pb-0.5"
                      >
                        VIEW DETAILS
                        {isExpanded ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="col-span-3">
                  <span className="text-sm text-gray-to-white-600">
                    {formatDate(transaction.createdAt)}
                  </span>
                </div>

                <div className="col-span-3">
                  <span className="text-sm text-gray-to-white-600">
                    {getMoreInfo(transaction)}
                  </span>
                </div>

                <div className="col-span-3 text-right">
                  <span
                    className={`font-bold text-lg ${isPositive ? "text-green-600" : "text-gray-to-white-900"
                      }`}
                  >
                    {formatAmount(
                      transaction.ledger.amount,
                      transaction.ledger.purpose
                    )}
                  </span>
                </div>
              </div>

              {isExpanded && hasLineup && (
                <div className="px-6 pb-5 bg-table-rows">
                  <div className="grid md:grid-cols-3 grid-cols-2 lg:grid-cols-4 gap-4 mt-3 border-t border-border">
                    {transaction?.lineup?.picks.map((pick, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3">
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-gray-to-white-900">
                            {pick?.players?.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            {getSelectionType(pick?.selection)}{" "}
                            {pick?.projection}{" "}
                            {pick?.playerOdds?.marketName}{" "}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>


      {pagination && onPageChange && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          itemsPerPage={pagination.itemsPerPage}
          onPageChange={onPageChange}
        />
      )}
    </div>

  );
};
