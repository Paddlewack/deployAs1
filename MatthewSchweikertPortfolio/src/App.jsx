import { useState } from 'react'
import './App.css'
import { Button, HStack, Box, Flex } from "@chakra-ui/react"
import SideBarNav from './components/ui/sidebarnav'

function  App(){
  return (
    <Flex direction="row">
      <SideBarNav/>
      <HStack>
      <Button colorPalette="primary" variant="solid">Click me</Button>
      <Box bg="bg" color="text">Page content</Box>
      <Box bg="terracotta" color="color.white">Direct token use</Box>
      </HStack>
    </Flex>
    
  )
}

export default App
