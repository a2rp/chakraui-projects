import { useState } from "react";
import { Badge, Box, Button, ColorPicker, DatePicker, Field, FileUpload, HStack, Portal, SimpleGrid, Stack, TagsInput, Text, parseColor } from "@chakra-ui/react";
import { parseDate } from "@internationalized/date";
import { TbCalendar, TbCheck, TbFileUpload, TbPalette } from "react-icons/tb";
import { DemoCard, DemoPage } from "../../components/DemoShell";

const swatches = ["#6d4aff", "#0e9f8a", "#e45757", "#e09a28"];

export default function Inputs() {
    const [range, setRange] = useState([parseDate("2027-02-12"), parseDate("2027-02-17")]);
    const [color, setColor] = useState(parseColor("#6d4aff"));
    const [tags, setTags] = useState(["React", "Chakra UI"]);
    const hexColor = color.toString("hex");

    return (
        <DemoPage eyebrow="LAB 01 · COMPOSED INPUTS" title="Let a single input handle a richer task." description="Explore Chakra’s specialized inputs for dates, colors, tags, and local files. Each demo is interactive and keeps its state in the browser.">
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
                <DemoCard title="Date range picker" description="Choose a start and end date with Chakra’s calendar composition.">
                    <DatePicker.Root selectionMode="range" value={range} onValueChange={(details) => setRange(details.value)} closeOnSelect={false}>
                        <DatePicker.Label fontSize="sm" fontWeight="600">Project window</DatePicker.Label>
                        <DatePicker.Control>
                            <DatePicker.Input placeholder="Select a date range" />
                            <DatePicker.IndicatorGroup><DatePicker.Trigger aria-label="Open date calendar"><TbCalendar /></DatePicker.Trigger></DatePicker.IndicatorGroup>
                        </DatePicker.Control>
                        <Portal>
                            <DatePicker.Positioner>
                                <DatePicker.Content>
                                    <DatePicker.View view="day"><DatePicker.Header /><DatePicker.DayTable /></DatePicker.View>
                                    <DatePicker.View view="month"><DatePicker.Header /><DatePicker.MonthTable /></DatePicker.View>
                                    <DatePicker.View view="year"><DatePicker.Header /><DatePicker.YearTable /></DatePicker.View>
                                </DatePicker.Content>
                            </DatePicker.Positioner>
                        </Portal>
                    </DatePicker.Root>
                    <Text fontSize="xs" color="fg.muted">Range value: {range.map((date) => date?.toString()).filter(Boolean).join(" to ")}</Text>
                </DemoCard>

                <DemoCard title="Color picker" description="Select a color, adjust the hue, or choose a preset swatch.">
                    <HStack gap="3" align="start">
                        <Box w="12" h="12" flexShrink="0" rounded="xl" bg={hexColor} borderWidth="1px" borderColor="border" aria-label={`Selected color ${hexColor}`} />
                        <ColorPicker.Root value={color} onValueChange={(details) => setColor(details.value)}>
                            <ColorPicker.HiddenInput />
                            <ColorPicker.Label fontSize="sm" fontWeight="600">Accent color</ColorPicker.Label>
                            <ColorPicker.Control>
                                <ColorPicker.Input />
                                <ColorPicker.Trigger aria-label="Open color picker"><TbPalette /></ColorPicker.Trigger>
                            </ColorPicker.Control>
                            <Portal>
                                <ColorPicker.Positioner>
                                    <ColorPicker.Content>
                                        <ColorPicker.Area />
                                        <ColorPicker.Sliders />
                                        <ColorPicker.SwatchGroup mt="3">
                                            {swatches.map((swatch) => <ColorPicker.SwatchTrigger key={swatch} value={swatch}><ColorPicker.Swatch value={swatch} /></ColorPicker.SwatchTrigger>)}
                                        </ColorPicker.SwatchGroup>
                                    </ColorPicker.Content>
                                </ColorPicker.Positioner>
                            </Portal>
                        </ColorPicker.Root>
                    </HStack>
                    <Badge alignSelf="start" colorPalette="purple">Current value: {hexColor}</Badge>
                </DemoCard>

                <DemoCard title="Tags input" description="Add, remove, and navigate tags with the keyboard.">
                    <Field.Root>
                        <TagsInput.Root value={tags} onValueChange={(details) => setTags(details.value)} max={5} addOnPaste>
                            <TagsInput.Label>Topics</TagsInput.Label>
                            <TagsInput.Control>
                                <TagsInput.Items />
                                <TagsInput.Input placeholder="Type a topic and press Enter" />
                            </TagsInput.Control>
                        </TagsInput.Root>
                        <Field.HelperText>Up to five tags. Paste comma-separated values to add several.</Field.HelperText>
                    </Field.Root>
                    <Text fontSize="xs" color="fg.muted">{tags.length} of 5 tags</Text>
                </DemoCard>

                <DemoCard title="Local file selection" description="Select files and inspect accepted names and sizes. Nothing is uploaded.">
                    <FileUpload.Root maxFiles={3} maxFileSize={5 * 1024 * 1024} accept={["image/*", "application/pdf"]}>
                        <FileUpload.HiddenInput />
                        <FileUpload.Dropzone borderStyle="dashed" borderColor="purple.300" bg="purple.subtle" rounded="xl" p="6">
                            <Stack align="center" gap="2" textAlign="center">
                                <Box color="purple.600"><TbFileUpload size={24} /></Box>
                                <FileUpload.DropzoneContent>
                                    <Text fontSize="sm" fontWeight="600">Drop files here or choose from your device</Text>
                                    <Text fontSize="xs" color="fg.muted">Images or PDFs, up to 5 MB each</Text>
                                </FileUpload.DropzoneContent>
                                <FileUpload.Trigger asChild><Button size="sm" variant="outline" colorPalette="purple">Browse files</Button></FileUpload.Trigger>
                            </Stack>
                        </FileUpload.Dropzone>
                        <FileUpload.ItemGroup><FileUpload.Items /></FileUpload.ItemGroup>
                    </FileUpload.Root>
                    <HStack color="fg.muted" fontSize="xs"><TbCheck /><Text>Browser-only demo; no file leaves this device.</Text></HStack>
                </DemoCard>
            </SimpleGrid>
        </DemoPage>
    );
}
