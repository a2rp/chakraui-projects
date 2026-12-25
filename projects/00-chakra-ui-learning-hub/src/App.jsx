import { Box, Flex, Link } from "@chakra-ui/react";
import Header from "./components/header";
import Footer from "./components/footer";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import ScrollToTop from "./components/scrollToTop";
import AppRoutes from "./AppRoutes";

const App = () => <Flex minH="100dvh" direction="column" bg="bg.canvas" color="fg"><ScrollToTop /><DocumentTitle /><Link href="#main-content" position="fixed" top="-20" left="4" zIndex="skipLink" p="3" rounded="md" bg="bg.panel" borderWidth="1px" _focus={{ top: "4" }}>Skip to content</Link><Header /><Box as="main" id="main-content" tabIndex={-1} flex="1" w="full"><AppRoutes /></Box><Footer /><GoTop /></Flex>;
export default App;
