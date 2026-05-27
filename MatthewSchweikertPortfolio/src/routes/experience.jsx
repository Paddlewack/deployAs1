import { Box, Flex, Heading, Text } from "@chakra-ui/react";

export default function Experience(){
    var experienceData = [
        {
            role: "Labourer",
            place: "AWF",
            timeframe: "Jun 2023 - Jan 2024",
            content: "My roles at AWF to date have included working at Insol Ltd. in aluminium fabrication from June to August 2023, as a drilling offsider for Flexidrill from September 2023 to January 2024, and other shorter-term assignments. In both longer term assignments, I worked as a cooperative team member, and was able to quickly learn on the job to become more proficient with tools and tasks which were initially new to me."
        },
        {
            role: "Picker/pruner",
            place: "Leaning Rock Cherries",
            timeframe: "Dec 2022 - Mar 2023",
            content: "Picking and pruning cherries required precision and concentration to work efficiently to meet targets for quality and quantity. "
        },
        {
            role: "Farmhand",
            place: "Big Hill Station, Moawhango",
            timeframe: "Summer of 2021 and 2024",
            content: "As part of a team, I assisted with work in the stock yards, being aware and responsive to the intentions of workmates to keep operations working as smooth as possible. I also worked independently across the farm on maintenance tasks."
        },
        {
            role: "Lifeguard",
            place: "Taihape Swim Centre",
            timeframe: "Jan 2018 - Feb 2020",
            content: "This job included working at reception, informing of and enforcing pool rules, water testing and record keeping, and cleaning. As an amicable and patient person, I was able to achieve the potentially confrontational task of making sure rules were followed by patrons without incident."
        },
        
    ]
    return(
        <Flex overflow="auto" direction="column">
            <Heading mt="5vh" ml="5vw" alignSelf={{base: "center", md: "start"}} size="5xl">Experience</Heading>
            <Box alignItems="center" my="auto">
                {
                experienceData.map(e => (
                    <ExperienceItem key={e.place +","+ e.role} {...e}/>
                ))
                }
            </Box>
            
        </Flex>
    )
}

function ExperienceItem({role, place, timeframe, content}){
    return(
        <Box rounded={3} p="4" my="2" mx="5vw" bg="colorPalette.muted" color="colorPalette.contrast">
        <Heading fontWeight="bold" size="xl">{role}</Heading>
        <Heading size="xl">{place}</Heading>
        <Heading size="xl">{timeframe}</Heading>
        <Text>{content}</Text>
        </Box>
    )
    
}