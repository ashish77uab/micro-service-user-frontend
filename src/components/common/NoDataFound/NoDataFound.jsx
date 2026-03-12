import { Search, Database, RefreshCw } from "lucide-react";
import CustomButton from "../CustomButton/CustomButton";

const NoDataFound = ({
    title = "No Data Found",
    description = "We couldn't find any data to display. Try adjusting your filters or check back later.",
    icon = "database",
    showRefresh = false,
    onRefresh,
}) => {
    const IconComponent = icon === "search" ? Search : Database;

    return (
        <div className="flex flex-col items-center rounded-2xl bg-accent justify-center py-8 px-6 animate-fade-in my-6">

            <div className="mb-8">


                <div className="relative w-24 h-24 rounded-full bg-primary from-accent to-accent/70 flex items-center justify-center shadow-glow">
                    <IconComponent className="w-10 h-10 text-white animate-float" />
                </div>

            </div>

            {/* Text Content */}
            <h3 className="text-2xl font-bold text-foreground mb-3 text-center">
                {title}
            </h3>
            <p className="text-muted-foreground text-gray-500 text-center max-w-md mb-6 leading-relaxed">
                {description}
            </p>

            {/* Action Button */}
            {showRefresh && (
                <CustomButton
                    variant="outline"
                    onClick={onRefresh}
                    className="group border-primary flex text-primary hover:border-accent hover:bg-accent/10 transition-all duration-300"
                    classChildren='flex flex-row gap-0'
                >
                    <RefreshCw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500" />
                    Refresh
                </CustomButton>
            )}
        </div>
    );
};

export default NoDataFound;
