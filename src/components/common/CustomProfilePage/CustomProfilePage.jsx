import { useDispatch } from "react-redux";
import CustomButton from "../CustomButton/CustomButton";
import { resetGetLineupConfig } from "../../../redux/slices/matches.slice";

export const CustomProfilePage = ({
  title,
  sideBarChildren,
  children,
  isShowTabs,
  isLoading,
  activeTab,
  handleSetActiveTab,
  tabsLable = [],
}) => {
  const disptch=useDispatch()
  return (
    <section className="bg-card rounded-xl overflow-hidden min-h-screen">
      <header className="w-full bg-secondary text-white px-5 py-3">
        <h2 className="text-xl font-semibold">{title}</h2>
      </header>
      <div className="flex gap-0 lg:gap-8 py-0 lg:py-4 max-lg:flex-col">
        {sideBarChildren && (
          <aside className="w-full lg:w-80 xl:w-96 p-4 bg-card rounded-2xl lg:border-r border-border">
            {sideBarChildren}
          </aside>
        )}

        <main className="flex-1 w-full p-4 sm:p-6">
          {isShowTabs && (
            <div className="flex bg-accent w-full md:w-full p-1.5 rounded-full gap-2 sm:gap-3 mb-6">
              {tabsLable.map((tab) => (
                <CustomButton
                  key={tab.value}
                  disabled={isLoading}
                  onClick={() =>{
                    disptch(resetGetLineupConfig()) 
                    handleSetActiveTab(tab.value)
                  }}
                  className={`flex-1 py-2 px-4 sm:px-6 rounded-full text-sm font-medium transition-all ${
                    activeTab === tab.value
                      ? "bg-secondary text-foreground shadow-sm"
                      : "text-gray-to-white-700 hover:bg-state-hover"
                  }`}
                >
                  {tab.label}
                </CustomButton>
              ))}
            </div>
          )}
          {children}
        </main>
      </div>
    </section>
  );
};
