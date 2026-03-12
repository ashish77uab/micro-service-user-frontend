// import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
// import { getRefferedUsersList } from "../../../redux/thunk/promotions.thunk";
import { Award, Calendar, Mail, UserCheck } from "lucide-react";
import { CustomBadge } from "../../../components/common/CustomBadge/CustomBadge";
import { PER_PAGE } from "../../../socket/config";

export const usePromotions = () => {
  //   const [currentPage, setCurrentPage] = useState(1);
  const { siteDetails } = useSelector((state) => state.general);
  const { referCode } = useSelector((state) => state.auth);

  //   const [itemsPerPage] = useState(PER_PAGE);
  // const { getRefferedUsers, getRefferedUsersLoading } = useSelector(
  //   (state) => state.promotons
  // );
  // const dispatch = useDispatch();
  const referralRaw = siteDetails?.referral;
  // useEffect(() => {
  //   const data = {
  //     perPage: itemsPerPage,
  //     page: currentPage,
  //   };
  //   dispatch(getRefferedUsersList(data));
  // }, [dispatch,itemsPerPage,currentPage]);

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
      code: referCode,
      bonus: referralAmount,
    },
    // {
    //   id: 2,
    //   title: 'Welcome Bonus',
    //   description: 'New users get instant $50 bonus on first deposit. Start your journey with extra funds.',
    //   code: 'WELCOME50',
    //   bonus: '$50'
    // },
    // {
    //   id: 3,
    //   title: 'VIP Rewards',
    //   description: 'Unlock exclusive benefits and earn up to $100 in rewards. Premium experience awaits.',
    //   code: 'VIPGOLD100',
    //   bonus: '$100'
    // },
    // {
    //   id: 4,
    //   title: 'Flash Sale',
    //   description: 'Limited time offer! Get $30 bonus with lightning fast activation. Don\'t miss out.',
    //   code: 'FLASH30NOW',
    //   bonus: '$30'
    // },
    // {
    //   id: 5,
    //   title: 'Premium Pass',
    //   description: 'Upgrade to premium and receive $75 instant bonus. Experience the best features.',
    //   code: 'PREMIUM75',
    //   bonus: '$75'
    // },
    // {
    //   id: 6,
    //   title: 'Double Rewards',
    //   description: 'Earn double points on every transaction. Maximize your benefits today.',
    //   code: 'DOUBLE2X',
    //   bonus: '$40'
    // },
    // {
    //   id: 7,
    //   title: 'Birthday Special',
    //   description: 'Celebrate with us! Get special birthday bonus just for you.',
    //   code: 'BDAY60',
    //   bonus: '$60'
    // },
    // {
    //   id: 8,
    //   title: 'Loyalty Bonus',
    //   description: 'Thank you for being with us! Exclusive bonus for our loyal members.',
    //   code: 'LOYAL85',
    //   bonus: '$85'
    // }
  ];

  // const columns = [
  //   {
  //     header: "ID",
  //     key: "id",
  //     align: "left",
  //     render: (row) => (
  //       <span className="font-mono text-gray-900">#{row.id}</span>
  //     ),
  //   },
  //   {
  //     header: "User Name",
  //     key: "name",
  //     align: "left",
  //     render: (row) => (
  //       <div className="flex items-center gap-2">
  //         <UserCheck className="w-4 h-4 text-teal-600" />
  //         <span className="font-medium text-gray-900">{row.name}</span>
  //       </div>
  //     ),
  //   },
  //   {
  //     header: "Email",
  //     key: "email",
  //     align: "left",
  //     render: (row) => (
  //       <div className="flex items-center gap-2">
  //         <Mail className="w-4 h-4 text-gray-400" />
  //         <span className="text-gray-700">{row.email}</span>
  //       </div>
  //     ),
  //   },
  //   {
  //     header: "First Name",
  //     key: "firstName",
  //     align: "left",
  //     render: (row) => <span className="text-gray-700">{row.firstName}</span>,
  //   },
  //   {
  //     header: "Last Name",
  //     key: "lastName",
  //     align: "left",
  //     render: (row) => <span className="text-gray-700">{row.lastName}</span>,
  //   },
  //   {
  //     header: "Joined Date",
  //     key: "joinedDate",
  //     align: "center",
  //     render: (row) => (
  //       <div className="flex items-center justify-center gap-2">
  //         <Calendar className="w-4 h-4 text-gray-400" />
  //         <span className="text-gray-700">
  //           {new Date(row.joinedDate).toLocaleDateString("en-US", {
  //             year: "numeric",
  //             month: "short",
  //             day: "numeric",
  //           })}
  //         </span>
  //       </div>
  //     ),
  //   },
  //   {
  //     header: "Status",
  //     key: "status",
  //     align: "center",
  //     render: () => (
  //       <CustomBadge
  //         value="active"
  //         styleMap={{
  //           active: "bg-green-100 text-green-800 border-green-200",
  //           pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  //           inactive: "bg-gray-100 text-gray-800 border-gray-200",
  //         }}
  //         labelMap={{
  //           active: "Active",
  //           pending: "Pending",
  //           inactive: "Inactive",
  //         }}
  //         showIcon={true}
  //         iconMap={{
  //           active: Award,
  //         }}
  //       />
  //     ),
  //   },
  // ];

  // const paginationData={
  //   currentPage: currentPage,
  //   totalPages: getRefferedUsers.totalPages,
  //   totalItems: getRefferedUsers.totalCount,
  //   itemsPerPage: itemsPerPage
  // }
  // const handlePageChange = (page) => {
  //   setCurrentPage(page);
  // };
  return {
    promotions,
    //  columns,
    // getRefferedUsers ,
    // loading:getRefferedUsersLoading,
    // paginationData,
    // handlePageChange
  };
};
