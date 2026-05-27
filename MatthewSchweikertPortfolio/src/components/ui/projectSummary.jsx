import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { useToken } from "@chakra-ui/react";

export default function ProjectSummary({role, goal, outcomes}){

    return(
        <Flex direction="column">
            <Flex p="2" bg="colorPalette.solid" direction={{base: "column", md: "row"}} mx="5vw" my="1">
                <Heading color="black" minWidth="200px">My Role:</Heading>
                <Text color="black">{role}</Text>               
            </Flex>
            <Flex p="2" bg="colorPalette.solid" direction={{base: "column", md: "row"}} mx="5vw" my="1">
                <Heading color="black" minWidth="200px">The Goal:</Heading>
                <Text color="black">{goal}</Text>
            </Flex>
            <Flex p="2" bg="colorPalette.solid" direction={{base: "column", md: "row"}} mx="5vw" my="1">
                <Heading color="black" minWidth="200px">Key Outcomes:</Heading>
                <Text color="black">{outcomes}</Text>
            </Flex>
        </Flex>
    )
}