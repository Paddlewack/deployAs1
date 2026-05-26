import { useState } from "react";
import {
  Box,
  Flex,
  VStack,
  Text,
  IconButton,
  Drawer,
  Tooltip,
  Button,
  Portal,
  CloseButton,
} from "@chakra-ui/react";
import { GiHamburgerMenu } from "react-icons/gi";

const NAV_ITEMS = [
  { label: "Home", active: true },
  { label: "Works"},
  { label: "Project 1"},
  { label: "Project 2"},
  { label: "Project 3"},
  { label: "Education"},
  { label: "Experience"},
  { label: "About"},
];

const BOTTOM_ITEMS = [
  { label: "Email" },
];

function NavItem({ label, active, onClick, compact = false }) {
    return (
    <Tooltip.Root colorPalette="primary">
      <Tooltip.Trigger asChild>
        <Flex
          as="button"
          onClick={onClick}
          align="center"
          gap={compact ? 0 : 3}
          justify={compact ? "center" : "flex-start"}
          px={compact ? 0 : 4}
          py={3}
          w="100%"
          borderRadius="xl"
          fontWeight={active ? 600 : 400}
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
          {!compact && (
            <Text flex={1} textAlign="left">{label}</Text>
          )}
        </Flex>
      </Tooltip.Trigger>
      {compact && (
        <Tooltip.Content>{label}</Tooltip.Content>
      )}
    </Tooltip.Root>
  );
}

function Sidebar({ onNavigate, compact = false }) {
  const [activeItem, setActiveItem] = useState("Home");

  const handleClick = (label) => {
    setActiveItem(label);
    onNavigate?.(label);
  };

  return (
    <Flex
      colorPalette="primary"
      direction="column"
      h="100%"
      borderRight="1px solid"
      py={6}
      px={compact ? 2 : 4}
      gap={1}
    >
      <Flex
        align="center"
        justify={compact ? "center" : "flex-start"}
        gap={3}
        px={compact ? 0 : 2}
        mb={8}
      >
        {!compact && (
          <Text fontWeight={700} fontSize="md" letterSpacing="-0.02em">
            Stellar
          </Text>
        )}
      </Flex>

      <VStack align="stretch" gap={1} flex={1}>
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.label}
            {...item}
            active={activeItem === item.label}
            onClick={() => handleClick(item.label)}
            compact={compact}
          />
        ))}
      </VStack>


      <VStack align="stretch" gap={1}>
        {BOTTOM_ITEMS.map((item) => (
          <NavItem
            key={item.label}
            {...item}
            active={false}
            onClick={() => handleClick(item.label)}
            compact={compact}
          />
        ))}

        <Flex
          align="center"
          gap={compact ? 0 : 3}
          justify={compact ? "center" : "flex-start"}
          px={compact ? 0 : 2}
          py={2}
          mt={2}
        >
          {!compact && (
            <Box>
              <Text fontSize="sm" fontWeight={600} lineHeight={1.3}>
                Jordan Lee
              </Text>
              <Text fontSize="xs" lineHeight={1.3}>
                Pro plan
              </Text>
            </Box>
          )}
        </Flex>
      </VStack>
    </Flex>
  );
}

export default function SideBarNav() {
  const [currentPage, setCurrentPage] = useState("Home");

  const handleNavigate = (label) => {
    setCurrentPage(label);
  };

  return (
      <Flex colorPalette="primary" h="100vh" overflow="hidden">
        {/* Desktop sidebar — full width */}
        <Box
          display={{ base: "none", lg: "flex" }}
          w="220px"
          flexShrink={0}
          flexDirection="column"
          h="100%"
        >
          <Sidebar onNavigate={handleNavigate} compact={false} />
        </Box>

        {/* Desktop sidebar — compact (md–lg) */}
        <Box
          display={{ base: "none", md: "flex", lg: "none" }}
          w="64px"
          flexShrink={0}
          flexDirection="column"
          h="100%"
        >
          <Sidebar onNavigate={handleNavigate} compact={true} />
        </Box>

        {/* Mobile drawer */}
        <Drawer.Root >
      <Flex display={{ base: "flex", md: "none" }} >
    <Drawer.Trigger asChild>
      <IconButton display={{ base: "flex", md: "none" }} icon={<GiHamburgerMenu />} variant="ghost" aria-label="Open menu" />
    </Drawer.Trigger>
  </Flex>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Body>
                <Sidebar onNavigate={handleNavigate} compact={false} />
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>

        {/* Main content */}
        <Flex direction="column" flex={1} overflow="hidden">
          <Box flex={1} overflowY="auto" p={{ base: 5, md: 8 }}>
            <Text
              fontSize={{ base: "xl", md: "2xl" }}
              fontWeight={700}
              mb={1}
              letterSpacing="-0.02em"
            >
              {currentPage}
            </Text>
            <Text fontSize="sm" mb={8}>
              Welcome back, Jordan. Here's what's happening.
            </Text>

            {/* Demo grid */}
            <Flex wrap="wrap" gap={4}>
              {["Metric A", "Metric B", "Metric C", "Metric D"].map((m, i) => (
                <Box
                  key={m}
                  flex="1 1 160px"
                  border="1px solid"
                  borderRadius="xl"
                  p={5}
                >
                  <Text fontSize="xs" mb={1}>{m}</Text>
                  <Text fontSize="2xl" fontWeight={700}>
                    {["2,840", "94%", "$12.4k", "138"][i]}
                  </Text>
                </Box>
              ))}
            </Flex>
          </Box>
        </Flex>
      </Flex>
  );
}
