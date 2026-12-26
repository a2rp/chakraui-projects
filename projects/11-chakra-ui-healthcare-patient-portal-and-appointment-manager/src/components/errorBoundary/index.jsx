import { Component } from "react";
import { Button, Container, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import { TbAlertTriangle, TbRefresh } from "react-icons/tb";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError() {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error, errorInfo) {
        console.error(error, errorInfo);
    }

    handleReload = () => {
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            return (
                <Container maxW="2xl" py="20">
                    <Stack gap="4" align="start">
                        <HStack color="orange.600"><TbAlertTriangle /><Text fontWeight="700">PORTAL ERROR</Text></HStack>
                        <Heading>Something went wrong.</Heading>
                        <Text color="fg.muted">An unexpected error occurred. Reload the page to try again.</Text>
                        <Button colorPalette="teal" onClick={this.handleReload}><TbRefresh /> Reload page</Button>
                    </Stack>
                </Container>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
