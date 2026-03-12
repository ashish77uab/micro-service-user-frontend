import React from 'react'
import { Button, Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader } from '@heroui/react'

const CustomDrawer = ({ isOpen, onOpenChange, backdropClass, headerClass, bodyClass, baseClass, headerContent, bodyContent, footerClass, footerContent, customCloseArrow, backdrop = 'blur' }) => {
    return (
        <Drawer

            backdrop={backdrop}
            hideCloseButton={Boolean(customCloseArrow)}
            classNames={{
                backdrop: `${backdropClass}`,
                wrapper: `z-[1000] overflow-hidden rounded-lg`,
                base: ` ${baseClass} h-full bg-card  rounded-lg shadow-2xl/20`,
                header: `${headerClass} bg-secondary items-center text-center`,
                body: `${bodyClass} p-2`,
                footer: `${footerClass} p-2`
            }}

            isOpen={isOpen} onOpenChange={onOpenChange}>
            <DrawerContent>
                {(onClose) => (
                    <>
                        <DrawerHeader className="flex gap-1">
                            {headerContent}
                            {customCloseArrow && customCloseArrow(onClose)}
                        </DrawerHeader>
                        <DrawerBody>
                            {bodyContent}
                        </DrawerBody>
                        <DrawerFooter>
                            {footerContent ? footerContent(onClose) :
                                null
                            }
                        </DrawerFooter>
                    </>
                )}
            </DrawerContent>
        </Drawer>
    )
}

export default CustomDrawer