
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PER_PAGE } from "../../../socket/config";
import { getSupportQueriesThunk } from "../../../redux/thunk/auth.thunk";
import { statusFilterOptions } from "../constants";
import moment from "moment";
import { Chip } from "@heroui/react";
import { CustomBadge } from "../../../components/common/CustomBadge/CustomBadge";



import { MessageSquareReply, MessageSquareShare } from 'lucide-react';
import CustomTooltip from "../../../components/common/CustomTooltip/CustomTooltip";


export const useSupport = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({})

  const [isOpen, setIsOpen] = useState(false);


  const dispatch = useDispatch();

  const {
    supportQueryLoading,
    supportQueryData, } = useSelector((state) => state.auth);








  const filtersFields = useMemo(() => {
    return [
      {
        key: "Status",
        label: "Status",
        options: statusFilterOptions,
      },
    ]
  }, [])


  useEffect(() => {
    dispatch(getSupportQueriesThunk({
      page: currentPage,
      ...filters
    }))
  }, [currentPage, filters])





  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
    setCurrentPage(1);
  };



  const clearAllFilters = () => {
    setFilters({})
    setCurrentPage(1);
  };


  const columns = [
    {
      header: "Date",
      align: "left",
      render: (row) => (
        <span className="font-semibold">{moment(row?.created_at).format('DD MMMM YYYY')}</span>
      ),
    },
    {
      header: "Subject",
      key: "subject",
      align: "left",
    },
    {
      header: "Status",
      key: "status",
      align: "center",
      render: (row) => (
        <CustomBadge
          value={row.status}
          transform={() => statusFilterOptions?.find(({ value }) => value === row?.status)?.label ?? '-'}
          variant="rounded-full"
          showIcon={false}
        />
      )
    },
    {
      header: "Unread Messages",
      key: 'unread_message_count',
      align: "center",
    },
    {
      header: "Action",
      align: 'center',
      render: (row) => (
        <div className="flex gap-4 items-center justify-center">

          <CustomTooltip content='View query'>
            <button className="cursor-pointer">
              <MessageSquareShare />
            </button>
          </CustomTooltip>


          <CustomTooltip content='Reopen query'>


            <button className="cursor-pointer">
              <MessageSquareReply />
            </button>
          </CustomTooltip>
        </div>
      )
    }

  ];




  return {
    supportQueryData,
    paginationData: { currentPage, totalPages: supportQueryData?.totalPages, totalItems: supportQueryData?.threadTickets?.length, itemsPerPage: 10, onPageChange: handlePageChange },
    supportQueryLoading,
    handleFilterChange,
    clearAllFilters,
    handlePageChange,
    filtersFields,
    filters,
    columns,
    isOpen,
    setIsOpen

  };
};