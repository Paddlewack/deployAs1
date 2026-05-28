import { Flex, Heading, Text } from "@chakra-ui/react"

export default function About(){
    return(
            <Flex overflow="auto" direction="column">
                <Heading mt="5vh" ml="5vw" alignSelf={{base: "center", md: "start"}} size="5xl">About Me</Heading>
                <Text mt="5vh" ml="5vw" >Really not much interesting to say. Might be better off without this page until I can come up with something.</Text>
                                
            </Flex>
        )

}