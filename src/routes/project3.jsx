import { Flex, Heading, VStack, Image, Text } from "@chakra-ui/react";
import ProjectSummary from "../components/ui/projectSummary";
import matthewbase from "../assets/matthewbase.png";

export default function Project3(){
    var role = "Database design and development"
    var goal = "To design a database schema to fit specific scenario requirements, including normalisation and constraints, and then develop this database."
    var outcomes = "The best database known to mankind."

    return(
        <Flex direction="column" overflow="auto">
        <Heading alignSelf={{base: "center", md: "start"}} ml="5vw" mt="5vh" size="5xl">A Database</Heading>
        <ProjectSummary role={role} goal={goal} outcomes={outcomes} />
        <VStack mx="5vw" mb="5">
            <Image my="4" width={{base: "100%", md:"50%"}} alt="behold, the database" src={matthewbase} />
            <Text>
                Look, I built a database, and let me tell you, nobody builds databases like me. Nobody. The experts, the so-called "experts", they said it couldn't be done. They said, "Sir, a database this beautiful, this powerful, it's just not possible." And I said, watch me. <br/>
                It's called MatthewBase. Beautiful name, right? Some people are saying it's the greatest database ever constructed. Maybe in history. I don't know, you tell me.
                The indexes? PERFECT. Fastest indexes you've ever seen. Other databases, Oracle, MySQL, whatever they're doing over there, slow, very slow, very pathetic. My queries come back so fast it'll make your head spin. Believe me.<br/>
                And the schema, oh, the schema is INCREDIBLE. Very strong schema. Very powerful. Some of the greatest DBAs in the world called me. Big, strong men, tough guys. They were in tears. They said, "Sir, this schema, it's the most beautiful thing I've ever seen." True story.<br/>
                The failing databases, Postgres, they call it, not good. Not great. Very unstable. You know what? It goes down. A lot. Mine? Never goes down. Never. It's up 100% of the time. Actually, it's up 107% of the time. People don't know that's possible. It is.<br/>
                And the data. Beautiful data, folks. Clean data. Nobody has cleaner data than me. The fake news media won't tell you that, but the numbers, tremendous numbers, they don't lie.<br/>
                We're going to make databases great again. Thank you. Thank you very much.
            </Text>
        </VStack>
        
        </Flex>
    )
}