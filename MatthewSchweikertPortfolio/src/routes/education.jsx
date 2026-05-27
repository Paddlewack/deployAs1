import { Box, Center, Flex, Heading, Text } from "@chakra-ui/react";

export default function Education(){
    var educationData = [
        {
            qual: "Bachelor of Information Technology",
            inst: "Southern Institute of Technology",
            start: 2024,
            end: 2026,
            content: "My studies here encompassed a wide range of subjects, including C# programming, Unity engine game development, web development with CSS, HTML, JavaScript, .Net, and React, computer networking, database, and IT project management."
        },
        {
            qual: "Diploma in Science and Technology (Agricultural Science)",
            inst: "Massey University",
            start: 2021,
            end: 2022,
            content: "I successfully completed two years towards a Bachelor of Agricultural Science."
        },
        {
            qual: "NCEA Level 3",
            inst: "Feilding High School",
            start: 2012,
            end: 2016,
            content: "In my final year here I Attended The Rotary National Science and Technology Forum, and received awards for Year 13 Merit, Calculus, The Johnston Family Cup for Excellence in Mathematics, Physics, and The Fonterra Science and Technology Prize."
        }
    ]
    return(
        <Flex overflow="auto" direction="column">
            <Heading mt="5vh" ml="5vw" alignSelf={{base: "center", md: "start"}} size="5xl">Education</Heading>
            <Box alignItems="center" my="auto">
                {
                educationData.map(e => (
                    <EducationItem key={e.qual} {...e}/>
                ))
                }
            </Box>
            
        </Flex>
    )
}

function EducationItem({qual, inst, start, end, content}){
    return(
        <Box rounded={3} p="4" my="2" mx="5vw" bg="colorPalette.muted" color="colorPalette.contrast">
        <Heading fontWeight="bold" size="xl">{qual}</Heading>
        <Heading size="xl">{inst}</Heading>
        <Heading size="xl">{start} - {end}</Heading>
        <Text>{content}</Text>
        </Box>
    )
    
}