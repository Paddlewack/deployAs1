import { Grid, Heading, Box, Text, Flex, Link } from "@chakra-ui/react"

export default function Works(){
    return(
        <Flex direction="column">
            <Heading mt="5vh" ml="5vw" alignSelf={{base: "center", md: "start"}} size="5xl">Things I've Made</Heading>
        <Flex my="auto" direction="column" justifyContent="center">
            
            <Grid pt="50px" mx="5vw" gap="4" templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}>
                <WorksCard route="/project1" projName="Astro Arena" projDesc="With myself as the primary programmer the team was able to develop a simple yet functional networked multiplayer game in Unity."/>
                <WorksCard route="/project2" projName="This Website" projDesc="Look around! This entire website has been designed and developed by myself, using React and Chakra UI."/>
                <WorksCard route="/project3" projName="A Database" projDesc="A have made a database. Source: trust me bro."/>
            </Grid>
        </Flex>
        </Flex>
    )
}
function WorksCard({projName, projDesc, route}){
    return(
        <Link flexDirection="column" href={route} bg="colorPalette.muted" color="black" rounded={6} p="5" width="95%" mx="auto">
            <Heading mx="1" my="4">
                {projName}
            </Heading>
            <Text mx="1" my="4">
                {projDesc}
            </Text>
        </Link>
    )
}