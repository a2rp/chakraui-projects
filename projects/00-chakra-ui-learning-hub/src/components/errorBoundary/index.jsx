import { Component } from "react";
import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";

class ErrorBoundary extends Component {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    componentDidCatch(error) { console.error("Learning hub render failed:", error); }
    render() {
        if (!this.state.failed) return this.props.children;
        return <Box role="alert" maxW="640px" mx="auto" my="16" p="8" borderWidth="1px" borderColor="border" rounded="xl" bg="bg.panel"><VStack align="start" gap="4"><Heading size="lg">This page hit a problem</Heading><Text color="fg.muted">Try reloading the page. Your other learning routes are still available.</Text><Button colorPalette="blue" onClick={() => window.location.reload()}>Reload page</Button></VStack></Box>;
    }
}

export default ErrorBoundary;
