import { UserCheck } from "lucide-react";
import { PromotionCard } from "./common/PromotionCard";
import { usePromotions } from "./hook/usePromotions";
import { CustomTable } from "../../components/common/CustomTable/CustomTable";

export default function Promotions() {
  const {
    promotions,
    // handlePageChange,
    // getRefferedUsers,
    // paginationData,
    // loading,
    // columns,
  } = usePromotions();
  return (
    <div className="min-h-screen bg-background from-gray-50 to-gray-100 p-6 md:p-10">
      <div className="max-w-[95rem] mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-to-white-900 mb-3">
            Promotions
          </h1>
          <p className="text-gray-to-white-600 text-lg">
            Refer friends and track your rewards
          </p>
        </div>

        <div className="h-[400px] overflow-y-auto mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {promotions.map((promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
