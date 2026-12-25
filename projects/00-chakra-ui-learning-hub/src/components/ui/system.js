import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
const config = defineConfig({
  theme: {
    tokens: {
      colors: { brand: { 50:{value:"#edf6ff"},100:{value:"#d7eaff"},200:{value:"#b8d7ff"},300:{value:"#8bbdff"},400:{value:"#5a9cff"},500:{value:"#2878f0"},600:{value:"#1c5fc7"},700:{value:"#1a4b9b"},800:{value:"#1a3d79"},900:{value:"#193361"} } },
      fonts: { heading:{value:"Inter, system-ui, sans-serif"}, body:{value:"Inter, system-ui, sans-serif"} },
    },
  },
});
export const system = createSystem(defaultConfig, config);
