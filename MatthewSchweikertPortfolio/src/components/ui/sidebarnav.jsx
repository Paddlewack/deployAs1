import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  Flex,
  VStack,
  Text,
  IconButton,
  Drawer,
  Button,
  Portal,
  CloseButton,
} from "@chakra-ui/react";
import { GiHamburgerMenu } from "react-icons/gi";

const NAV_ITEMS = [
  { label: "Home", active: true },
  { label: "Works" },
  { label: "Project 1", indent:1},
  { label: "Project 2", indent:1},
  { label: "Project 3", indent:1},
  { label: "Education"},
  { label: "Experience"},
  { label: "About"},
];

const BOTTOM_ITEMS = [
  { label: "Email" },
];

function NavItem({ label, active, onClick, indent}) {
    return (
      <Button onClick={onClick} variant="solid" background={active ? '#c57b57' : null} marginLeft={indent*5}>
        <Flex
          align="center"
          gap="0"
          justify="flex-start"
          px="0"
          py={3}
          w="100%"
          borderRadius="xl"
          fontWeight={active ? "semibold" : "normal"}
          fontSize="sm"
          transition="all 0.15s"
          position="relative"
          _active={{ transform: "scale(0.98)" }}
          aria-current={active ? "page" : undefined}
        >
          {active && (
            <Box
              position="absolute"
              left={0}
              top="50%"
              transform="translateY(-50%)"
              w="3px"
              h="60%"
              borderRightRadius="full"
            />
          )}
            <Text flex={1} textAlign="left">{label}</Text>
        </Flex>
      </Button>
  );
}

function Sidebar({ onNavigate}) {
  const location = useLocation();
  
  const getActiveFromPath = (path) => {
    const segment = path.replace("/", "") || "home";
    return NAV_ITEMS.find(
      (item) => item.label.toLowerCase().replace(/\s/g, "") === segment
    )?.label ?? "Home";
  };

  const [activeItem, setActiveItem] = useState(() => getActiveFromPath(location.pathname));


  const handleClick = (label) => {
    setActiveItem(label);
    onNavigate?.(label);
  };

  return (
    <Flex
      direction="column"
      h="100%"
      borderRight="1px solid"
      py={6}
      px={4}
      gap={1}
    >
      <Flex
        align="center"
        justify={"flex-start"}
        gap={3}
        px={2}
        mb={8}
      >
          <Text fontWeight={700} fontSize="md" letterSpacing="-0.02em">
            Matthew Schweikert
          </Text>
      </Flex>

      <VStack align="stretch" gap={1} flex={1}>
        {NAV_ITEMS.map((item) => (
          <NavItem background="color.grey"
            key={item.label}
            {...item}
            active={activeItem === item.label}
            onClick={() => handleClick(item.label)}
          />
        ))}
      </VStack>


      <VStack align="stretch" gap={1}>
        matthew@gmail.com
      </VStack>
    </Flex>
  );
}

export default function SideBarNav() {
  const [currentPage, setCurrentPage] = useState("Home");
  const navigate = useNavigate()

  const handleNavigate = (label) => {
    navigate(`/${label.toLowerCase().replace(/\s/g, "")}`)
  };

  return (
      <>
        {/* Desktop sidebar — full width */}
        <Box
          display={{ base: "none", md: "flex" }}
          w="300px"
          flexShrink={0}
          flexDirection="column"
          h="100%"
        >
          <Sidebar onNavigate={handleNavigate}/>
        </Box>

        {/* Mobile drawer */}
        <Drawer.Root placement="start">
          <Box
          display={{base: "block", md: "none"}}
          bg="black"
          position="fixed"
          top={3}
          left={3}
          zIndex="overlay"
          >
            <Drawer.Trigger asChild>
            <IconButton display={{ base: "flex", md: "none" }} variant="solid" aria-label="Open menu">
              <GiHamburgerMenu />
            </IconButton>
            </Drawer.Trigger>
          </Box>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Body colorPalette="primary" bg="bg">
                <Sidebar onNavigate={handleNavigate} />
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton 
              size="sm" 
                bg={{ base: "black", _dark: "white" }}
                color={{ base: "white", _dark: "black" }}
              />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
      </>
  );
}
