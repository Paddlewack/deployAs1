import { Flex, Heading, VStack, Image } from "@chakra-ui/react";
import ProjectSummary from "../components/ui/projectSummary";
import astroArena from "../assets/astro-arena.png"

export default function Project1(){
    var role = "Lead programmer"
    var goal = "A completed, working IT project completed within a timeframe of a few months. This ended up being a networked multiplayer turn-based game."
    var outcomes = "I developed game logic and networking code beyond what we initally expected to achieve, in that I was able to implement a lobby system to handle multiplayer connections in addition to a working game."

    return(
        <Flex direction="column">
        <Heading alignSelf={{base: "center", md: "start"}} ml="5vw" mt="5vh" size="5xl">Astro Arena</Heading>
        <ProjectSummary role={role} goal={goal} outcomes={outcomes} />
        <VStack mx="5vw" >
            <Image my="4" width={{base: "100%", lg:"70%"}} alt="Astro Arena Screenshot" src={astroArena} />
        </VStack>
        </Flex>
    )
}