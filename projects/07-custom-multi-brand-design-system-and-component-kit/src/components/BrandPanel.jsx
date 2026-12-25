import { chakra } from "@chakra-ui/react";

const BrandPanel = chakra("section", {
    base: {
        position: "relative",
        overflow: "hidden",
        borderWidth: "1px",
        borderColor: "line",
        borderRadius: "xl",
        bg: "panel",
        p: { base: "5", md: "7" },
        _before: {
            position: "absolute",
            top: "0",
            left: "0",
            width: "4px",
            height: "100%",
            content: '""',
            bg: "brand.solid",
        },
    },
});

export default BrandPanel;
