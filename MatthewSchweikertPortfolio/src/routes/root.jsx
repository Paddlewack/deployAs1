import { Outlet } from "react-router-dom"
import SideBarNav from "../components/ui/sidebarnav"
import { Flex } from "@chakra-ui/react";

export default function Root(){
    return(
        <Flex bg="bg" colorPalette="primary" h="100vh" overflow="hidden">
            <SideBarNav/>
            <Outlet />
        </Flex>
        
    )
}