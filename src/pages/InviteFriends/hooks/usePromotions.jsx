import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRefferedUsersList } from "../../../redux/thunk/promotions.thunk";
import { Award, Calendar, Mail, UserCheck } from "lucide-react";
import { CustomBadge } from "../../../components/common/CustomBadge/CustomBadge";
import { PER_PAGE } from "../../../socket/config";

export const usePromotions = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { siteDetails } = useSelector((state) => state.general);
  const [itemsPerPage] = useState(PER_PAGE);
  const { getRefferedUsers, getRefferedUsersLoading } = useSelector(
    (state) => state.promotons
  );
  const dispatch = useDispatch();
  const referralRaw = siteDetails?.referral;
  useEffect(() => {
    const data = {
      perPage: itemsPerPage,
      page: currentPage,
    };
    dispatch(getRefferedUsersList(data));
  }, [dispatch, itemsPerPage, currentPage]);

  let referral = {};
  if (typeof referralRaw === "string") {
    try {
      referral = JSON.parse(referralRaw);
    } catch {
      referral = {};
    }
  } else if (typeof referralRaw === "object") {
    referral = referralRaw;
  }
  const referralAmount = referral?.amount || 0;
  const promotions = [
    {
      id: 1,
      title: "Refer a Friend",
      description: `Get up to $${referralAmount} in bonus funds instantly. Copy the code below to send to others.`,
      code: "PRHVDSHS",
      bonus: referralAmount,
    },
  ];

  const columns = [
    {
      header: "S.no",
      key: "id",
      align: "left",
      render: (row, index) => {
        const serialNumber = (currentPage - 1) * 10 + index + 1;

        return (
          <span className="font-mono">
            {serialNumber}
          </span>
        );
      },
    },
    {
      header: "Username",
      key: "name",
      align: "left",
      render: (row) => (
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-teal-600" />
          <span className="font-medium">{row.username}</span>
        </div>
      ),
    },
    {
      header: "Email",
      key: "email",
      align: "left",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-400" />
          <span className="text-gray-to-white-700">{row.email}</span>
        </div>
      ),
    },
    {
      header: "First Name",
      key: "firstName",
      align: "left",
      render: (row) => <span className="text-gray-to-white-700">{row.firstName}</span>,
    },
    {
      header: "Last Name",
      key: "lastName",
      align: "left",
      render: (row) => <span className="text-gray-to-white-700">{row.lastName}</span>,
    },
    {
      header: "Joined Date",
      key: "joinedDate",
      align: "center",
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-gray-to-white-700">
            {new Date(row.joinedDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      ),
    },
    {
      header: "Status",
      key: "isActive",
      align: "center",
      render: (row) => (
        <CustomBadge
          value={row.isActive ? "active" : "inactive"}
          styleMap={{
            active: "bg-green-100 text-green-800 border-green-200",
            inactive: "bg-gray-100 text-gray-800 border-gray-200",
          }}
          labelMap={{
            active: "Active",
            inactive: "Inactive",
          }}
          showIcon={true}
          iconMap={{
            active: Award,
          }}
        />
      ),
    },

  ];

  const paginationData = {
    currentPage: currentPage,
    totalPages: getRefferedUsers.totalPages,
    totalItems: getRefferedUsers.totalCount,
    itemsPerPage: itemsPerPage
  }
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };
  return {
    promotions,
    columns,
    getRefferedUsers,
    loading: getRefferedUsersLoading,
    paginationData,
    handlePageChange
  };
};
