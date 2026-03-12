import React, { useEffect, useRef, useState } from 'react';
import { Tabs, Tab, Button } from '@heroui/react';
import GradientLeftArrow from '../../../assets/icons/components/GradientLeftArrow';
import GradientRightArrow from '../../../assets/icons/components/GradientRightArrow';

const CustomTabs = ({
    tabs,
    isDisabled,
    disabledKeys,
    onTabChange = null,
    placement = 'top',
    isVertical,
    ariaLabel = 'Dynamic tabs',
    tabWrapper = '',
    classBase = '',
    classTabList = '',
    classTab = '',
    classCursor = '',
    classTabContent = '',
    classPanel = '',
    selectedKeyPassed = null,
    LeftArrow,
    RightArrow,
}) => {
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(false);

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 5);
        }
    };

    useEffect(() => {
        const el = scrollRef.current;
        handleScroll();
        el?.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);
        return () => {
            el?.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    const scroll = (direction) => {
        if (!scrollRef.current) return;
        const scrollAmount = 150;
        scrollRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth',
        });
    };

    return (
        <>
            <div className={`relative overflow-hidden my-4 ${classBase}`}>
                <div className={`${classTabList} !px-0 overflow-hidden`}>
                    {showLeftArrow && (
                        <Button onClick={() => scroll('left')} className={` arrowleft-btn-gradient min-w-15 absolute top-0 -left-0.25 z-10 h-9.5 p-1 justify-start  ${LeftArrow}`}>
                            <GradientLeftArrow className="!w-4 !h-4" />
                        </Button>
                    )}
                    <Tabs
                        ref={scrollRef}
                        selectedKey={selectedKeyPassed}
                        isDisabled={isDisabled}
                        disabledKeys={disabledKeys}
                        onSelectionChange={onTabChange}
                        placement={placement}
                        isVertical={isVertical}
                        aria-label={ariaLabel}
                        classNames={{
                            tabWrapper: `${tabWrapper}`,
                            base: `w-full mb-0 ${classBase}`,
                            tabList: `scrollbar-hide min-h-9.5 text-white gap-4 p-0 overflow-y-hidden overflow-x-auto no-scrollber ${classTabList}`,
                            tab: `!before:hidden !after:hidden
                w-fit h-9 min-w-30 rounded-xl text-whiteOffset-1000 sidebarBgGradient rounded-xl text-sm font-[200] px-4 py-2 
                duration-300 transition-all ease-in-out
                data-[selected=true]:!bg-cyanDark-1000
                data-[selected=true]:!text-white-1000 
                data-[selected=true]:!font-semibold 
                ${classTab}
              `,
                            cursor: `!after:hidden !before:hidden w-full h-full bg-transparent rounded-xl shadow-none 
                before:w-full before:h-full before:bg-linetabs={tabs}
            selectedKeyPassed={activeKey}
            onTabChange={setActiveKey}
            placement="top"
            classBase="mb-4"
            classTabList="bg-darkBlue-1000"
            classTab="hover:bg-primaryLight-1000"
            classCursor=""
            classTabContent="!p-0"
            classPanel=" p-0"
        />ar-to-bl before:from-cyanDark-1000 before:to-cyanDark-1000
                before:rounded-xl before:block before:z-1 before:pointer-events-none before:absolute before:inset-0 
                after:w-[calc(100%_-_2px)] after:h-[calc(100%_-_2px)] 
                after:bg-linear-to-bl after:from-cyanDark-1000 after:to-cyanDark-1000 
                after:rounded-xl after:block after:z-1 after:pointer-events-none after:absolute after:inset-[1px] 
                ${classCursor}`,
                            tabContent: ` ${classTabContent}`,
                            panel: `p-4 text-white-1000 ${classPanel}`,
                        }}
                    >
                        {tabs.map((tab) => (
                            <Tab key={tab.id} id={tab.id} title={tab.label}
                            >
                                {tab.content}
                            </Tab>
                        ))}
                    </Tabs>

                    {showRightArrow && (
                        <Button onClick={() => scroll('right')} className={`justify-end arrow-right-btn-gradient min-w-15  absolute top-0 right-0 z-10 h-9.5 p-1 ${RightArrow}`}>
                            <GradientRightArrow className="!w-4 !h-4" />
                        </Button>
                    )}
                </div>
            </div>
        </>
    );
};

export default CustomTabs;
