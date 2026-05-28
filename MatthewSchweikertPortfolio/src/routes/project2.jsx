import { Flex, Heading, Image } from "@chakra-ui/react";
import ProjectSummary from "../components/ui/projectSummary";
import thisWebsite from "../assets/this-website.png"

export default function Project2(){
    var role = "Web design and development (frontend)"
    var goal = "A responsive, funstional, and appealing website made using React technologies."
    var outcomes = "Well, how does it feel? Does it work? I'd be inclined to say yes."

    return(
        <Flex direction="column">
        <Heading alignSelf={{base: "center", md: "start"}} ml="5vw" mt="5vh" size="5xl">This Website</Heading>
        <ProjectSummary role={role} goal={goal} outcomes={outcomes} />
        <Image alignSelf="center" width={{base: "100%", md:"60%"}} bg="colorPalette.muted" padding={4} mx="5vh" my="4" src={thisWebsite} />
        </Flex>
    )
}