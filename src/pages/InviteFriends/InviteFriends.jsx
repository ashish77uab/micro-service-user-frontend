import React from 'react'
import InviteFriendsModal from './common/InviteFriendsModal'
import { UserCheck } from 'lucide-react'
import { usePromotions } from './hooks/usePromotions';
import { CustomTable } from '../../components/common/CustomTable/CustomTable';

export default function InviteFriends() {
    const {
      // promotions,
      handlePageChange,
      getRefferedUsers,
      paginationData,
      loading,
      columns,
    } = usePromotions();
  return (
    <div className="min-h-full  flex flex-col items-center md:gap-8 gap-6 p-4">
    <InviteFriendsModal />

    <div className="max-w-7xl w-full flex flex-col items-start"> 
      <h2 className="text-2xl font-bold text-gray-to-white-900 mb-4 flex items-center gap-2">
        <UserCheck className="w-6 h-6 text-gray-to-white-700" />
        Referred Users
      </h2>
  
      <div className="flex justify-center w-full">
        <div className="w-full max-w-7xl">
          <CustomTable
            columns={columns}
            data={getRefferedUsers.referredUser}
            loading={loading}
            pagination={paginationData}
            onPageChange={handlePageChange}
            emptyMessage="No referred users yet."
            
          />
        </div>
      </div>
    </div>
  </div>
  

  )
}
