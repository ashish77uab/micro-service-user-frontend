
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PER_PAGE } from "../../../socket/config";
import { getSupportQueriesThunk, queryStatusUpdate } from "../../../redux/thunk/auth.thunk";
import { statusFilterOptions } from "../constants";
import moment from "moment";
import { CustomBadge } from "../../../components/common/CustomBadge/CustomBadge";



import { MessageSquareReply, MessageSquareShare, MessageSquareDot } from 'lucide-react';
import CustomTooltip from "../../../components/common/CustomTooltip/CustomTooltip";
import { useNavigate } from "react-router-dom";


export const useSupport = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({})

  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);


  const dispatch = useDispatch();

  const {
    supportQueryLoading,
    supportQueryData, userData } = useSelector((state) => state.auth);







  const handleChatNavigate = (id) => {
    navigate(`/support/view-resolution/${id}`)
  }



  const handleReopenChat = (id) => {

    dispatch(queryStatusUpdate({
      payload: {
        threadId: id,
        userId: userData?.id,
        status: 'reopened'
      },
      callback: () => handleChatNavigate(id)
    }))

  }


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
        <span className="font-semibold text-nowrap">{moment(row?.created_at).format('DD MMMM YYYY')}</span>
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
      align: "center",
      render: (row) => <div className="flex gap-2 justify-center items-center"><MessageSquareDot size={15} /> {row?.unread_message_count}</div>
    },
    {
      header: "Action",
      align: 'center',
      render: (row) => {



        const disableReopen = row?.status !== 'resolved'


        return (
          <div className="flex gap-4 items-center justify-center">

            <CustomTooltip content='View query'>
              <button onClick={() => handleChatNavigate(row?.id)} className="cursor-pointer">
                <MessageSquareShare />
              </button>
            </CustomTooltip>


            <CustomTooltip content='Reopen query'>


              <button disabled={disableReopen} onClick={() => handleReopenChat(row?.id)} className="cursor-pointer disabled:opacity-10">
                <MessageSquareReply />
              </button>
            </CustomTooltip>
          </div>
        )
      }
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