import { Image, Flex, Heading, Box, Grid, Card } from "@chakra-ui/react"
import profilePic from '../assets/profile-pic.png';

export default function Home(){
    return(
        <Flex overflow="auto" direction="column" width="100%">
        <Flex direction={{ base: "column", md: "row" }} width="100%" alignItems={{base: "center", md: "start"}}>
            <Image maxWidth={{base: "95vw", md: "60%"}} maxHeight="75vh" src={profilePic} alt="Matthew Schweikert, handsome boi" />
            <Box alignSelf="center" mx="5">
                <Heading size="xl">Developer</Heading>
                <Heading marginTop={8} size="6xl">Matthew Schweikert</Heading>
            </Box>
        </Flex>
        <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)", lg: "repeat(3, 1fr" }} gap={4} padding={4}>
            <Card.Root bg="cream" width="80%" key="1" mx="auto">
                <Card.Body  gap="2">
                <Card.Title>Skill 1</Card.Title>
                <Card.Description>
                    This is the card body. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Curabitur nec odio vel dui euismod fermentum.
          Curabitur nec odio vel dui euismod fermentum.
                </Card.Description>
                </Card.Body>
            </Card.Root>

            <Card.Root bg="cream" width="80%" key="2" mx="auto">
                <Card.Body gap="2">
                <Card.Title>Skill 2</Card.Title>
                <Card.Description>
                    This is the card body. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Curabitur nec odio vel dui euismod fermentum.
          Curabitur nec odio vel dui euismod fermentum.
                </Card.Description>
                </Card.Body>
            </Card.Root>

            <Card.Root bg="cream" width="80%" key="3" mx="auto">
                <Card.Body gap="2">
                <Card.Title>Skill 3</Card.Title>
                <Card.Description>
                    This is the card body. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Curabitur nec odio vel dui euismod fermentum.
          Curabitur nec odio vel dui euismod fermentum.
                </Card.Description>
                </Card.Body>
            </Card.Root>
        </Grid>
        </Flex>
    )
}