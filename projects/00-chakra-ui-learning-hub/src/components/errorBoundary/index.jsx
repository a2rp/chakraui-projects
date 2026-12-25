import { Component } from "react";
import { Alert, Button, Center, Stack } from "@chakra-ui/react";

class ErrorBoundary extends Component {
    state = { hasError: false };
    static getDerivedStateFromError() { return { hasError: true }; }
    componentDidCatch(error, info) { console.error(error, info); }
    render() {
        if (this.state.hasError) {
            return <Center minH="100vh" p="6"><Stack maxW="md"><Alert.Root status="error"><Alert.Indicator /><Alert.Title>Something went wrong.</Alert.Title></Alert.Root><Button onClick={() => window.location.reload()}>Reload page</Button></Stack></Center>;
        }
        return this.props.children;
    }
}
export default ErrorBoundary;
