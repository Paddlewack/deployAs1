import { useState } from 'react'
import './App.css'
import { Button, HStack, Box } from "@chakra-ui/react"

function  App(){
  return (
    <HStack>
      <Button colorPalette="primary" variant="solid">Click me</Button>
      <Box bg="bg" color="text">Page content</Box>
      <Box bg="terracotta" color="color.white">Direct token use</Box>
    </HStack>
  )
}

export default App
