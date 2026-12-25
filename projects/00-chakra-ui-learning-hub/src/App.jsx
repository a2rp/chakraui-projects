import { Box, Flex } from "@chakra-ui/react";
import Header from "./components/header";
import Footer from "./components/footer";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import ScrollToTop from "./components/scrollToTop";
import AppRoutes from "./AppRoutes";

const App = () => <Flex minH="100dvh" direction="column" bg="bg.canvas" color="fg"><ScrollToTop /><DocumentTitle /><Header /><Box as="main" flex="1" w="full"><AppRoutes /></Box><Footer /><GoTop /></Flex>;
export default App;
