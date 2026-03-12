

import { LineupTransactionTable } from "../../components/common/LineupTransactionTable/LineupTransactionTable";
import CommonFilters from "../../components/common/CommonFilters/CommonFilters";
import { useSupport } from "./hook/useSupport";
import { CustomTable } from "../../components/common/CustomTable/CustomTable";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import CustomModalDialog from "../../components/common/CustomModalDialog/CustomModalDialog";
import CreateQueryModal from "./components/CreateQueryModal";

export default function Support() {


  const { supportQueryData,
    paginationData,
    supportQueryLoading,
    handleFilterChange,
    clearAllFilters,
    handlePageChange,
    filters,
    filtersFields, columns, isOpen, setIsOpen } = useSupport();




  return (
    <div className="min-h-screen  bg-profile-pages py-8 px-4">
      <div className="max-w-[90rem] mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <div>

            <h1 className="text-2xl sm:text-4xl font-bold text-gray-to-white-900 mb-2">
              Support Queries
            </h1>
            <p className="text-gray-to-white-600 sm:text-xl text-sm">
              View and manage your queries
            </p>
          </div>


          <CustomButton onClick={() => setIsOpen(true)} buttonType="secondaryColor" className='h-4  px-3 rounded-3xl'>
            Create Query
          </CustomButton>
        </div>

        <CommonFilters
          filters={filtersFields}
          onClearAll={clearAllFilters}
          values={filters}
          onChange={handleFilterChange}
        />

        <CustomTable
          columns={columns}
          data={supportQueryData?.threadTickets || []}
          loading={supportQueryLoading}
          pagination={paginationData}
          onPageChange={handlePageChange}
          emptyMessage="No queries found"
          tableBodyClass='divide-none'
          tableRowsClass=''
        />



        <CustomModalDialog
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          modalHeaderTitle="Create new query"
          modalBodyContent={<CreateQueryModal />}
          hideCloseButton={false}
          classModalHeaderTitle="!text-foreground text-start px-6 !text-[20px]"
          classModalBase="!max-w-xl !border !border-none !rounded-lg  p-6"
          classModalBody="!text-foreground"
          scrollBehavior="inside"
          classCloseBtn="!absolute !top-4 !right-4 !text-gray-400 hover:!text-gray-600"
          classCloseIcon="!w-3 !h-3 !text-gray-400"
          preventCloseOnOutsideClick={true}
        />

      </div>
    </div>
  );
}