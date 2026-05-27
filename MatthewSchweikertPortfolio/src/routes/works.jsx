import { Grid, Heading, Box, Text, Flex } from "@chakra-ui/react"

export default function Works(){
    return(
        <Flex direction="column">
            <Heading mt="5vh" ml="5vw" alignSelf={{base: "center", md: "start"}} size="5xl">Things I've Made</Heading>
        <Flex my="auto" direction="column" justifyContent="center">
            
            <Grid pt="50px" mx="5vw" gap="4" templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}>
                <WorksCard projName="Project 1" projDesc="Boudin venison leberkas, beef ribs pastrami turkey meatloaf corned beef rump doner pork loin."/>
                <WorksCard projName="Project 2" projDesc="Bacon ipsum dolor amet alcatra corned beef bacon t-bone mortadella brisket flank. Tri-tip t-bone meatloaf shoulder spare ribs turkey. Ball tip bacon turducken, alcatra polony tri-tip andouille pork loin buffalo pork belly drumstick t-bone short loin kielbasa. Mortadella rump picanha meatloaf bacon turkey buffalo ball tip chislic. Boudin venison leberkas, beef ribs pastrami turkey meatloaf corned beef rump doner pork loin."/>
                <WorksCard projName="Project 3" projDesc="Bacon ipsum dolor amet alcatra corned beef bacon t-bone mortadella brisket flank. Tri-tip t-bone meatloaf shoulder spare ribs turkey. Ball tip bacon turducken, alcatra polony tri-tip andouille pork loin buffalo pork belly drumstick t-bone short loin kielbasa. Mortadella rump picanha meatloaf bacon turkey buffalo ball tip chislic. Boudin venison leberkas, beef ribs pastrami turkey meatloaf corned beef rump doner pork loin."/>
            </Grid>
        </Flex>
        </Flex>
        
    )
}
function WorksCard({projName, projDesc}){
    return(
        <Box bg="colorPalette.muted" color="black" rounded={6} p="5" width="95%" mx="auto">
            <Heading mx="1" my="4">
                {projName}
            </Heading>
            <Text mx="1" my="4">
                {projDesc}
            </Text>
        </Box>
    )
}