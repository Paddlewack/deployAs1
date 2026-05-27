import { Flex, Heading } from "@chakra-ui/react";
import ProjectSummary from "../components/ui/projectSummary";

export default function Project2(){
    var role = "Lorem ipsum"
    var goal = "Bacon ipsum dolor amet alcatra corned beef bacon t-bone mortadella brisket flank. Tri-tip t-bone meatloaf shoulder spare ribs turkey. Ball tip bacon turducken, alcatra polony tri-tip andouille pork loin buffalo pork belly drumstick t-bone short loin kielbasa. Mortadella rump picanha meatloaf bacon turkey buffalo ball tip chislic. Boudin venison leberkas, beef ribs pastrami turkey meatloaf corned beef rump doner pork loin."
    var outcomes = "Bacon ipsum dolor amet alcatra corned beef bacon t-bone mortadella brisket flank. Tri-tip t-bone meatloaf shoulder spare ribs turkey. Ball tip bacon turducken, alcatra polony tri-tip andouille pork loin buffalo pork belly drumstick t-bone short loin kielbasa. Mortadella rump picanha meatloaf bacon turkey buffalo ball tip chislic. Boudin venison leberkas, beef ribs pastrami turkey meatloaf corned beef rump doner pork loin."

    return(
        <Flex direction="column">
        <Heading alignSelf={{base: "center", md: "start"}} ml="5vw" mt="5vh" size="5xl">Project 2</Heading>
        <ProjectSummary role={role} goal={goal} outcomes={outcomes} />
        </Flex>
    )
}