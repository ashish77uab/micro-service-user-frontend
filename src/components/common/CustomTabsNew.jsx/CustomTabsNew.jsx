import { Tabs, Tab } from "@heroui/react";

const CustomTabsNew = ({ tabs, selected, onSelectionChange }) => {
  return (
    <div className="w-full h-full overflow-x-auto lg:overflow-x-visible hide-scrollbar">
      <div className="flex !h-full !w-full gap-4">
        <Tabs
          aria-label="Tabs colors"
          selectedKey={selected}
          onSelectionChange={onSelectionChange}
          radius="full"
          classNames={{
            base: "bg-accent p-1 w-full rounded-3xl h-full",
            tabList: "gap-0 !p-0 !w-full  overflow-x-auto  hide-scrollbar",
            tab: `
          w-auto h-10 max-sm:h-10.5 min-w-25.5 max-sm:min-w-16.5 rounded-4xl text-foreground text-sm font-normal px-4 py-2
          transition-all duration-300 ease-in-out
          data-[selected=true]:!bg-primary
          data-[selected=true]:!text-foreground
        `,
          }}
        >
          {/* {tabs?.length > 1 &&
            <Tab key={Number(tabs[1].id)} className={`w-auto h-10 rounded-4xl text-sm px-4 py-2 transition-all duration-300 ease-in-out ${
              selected === Number(tabs[1].id) ? '!bg-[#35C5CD] !text-white' : 'text-charcoalGray'
            }`} value={Number(tabs[1].id)} title={tabs[1].name} />
          } */}
          {tabs?.map((tab) => {
            // if(idx == 1) return
            return (
              <Tab key={Number(tab.id)} className={`w-auto h-10 rounded-4xl text-sm px-4 py-2 transition-all duration-300 ease-in-out ${selected === Number(tab.id) ? '!bg-primary !text-primary-foreground' : 'text-foreground'
                }`} value={Number(tab.id)} title={tab.name} />
            )
          })}
        </Tabs>
      </div>
    </div>
  );
};

export default CustomTabsNew;
