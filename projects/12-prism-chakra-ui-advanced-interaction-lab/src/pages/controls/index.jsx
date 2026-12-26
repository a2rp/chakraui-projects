import { useState } from "react";
import { Box, HStack, NumberInput, PinInput, RatingGroup, SegmentGroup, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { TbStar } from "react-icons/tb";
import { DemoCard, DemoPage } from "../../components/DemoShell";

const views = [
    { label: "Preview", value: "preview" },
    { label: "Code", value: "code" },
    { label: "Props", value: "props" },
];

export default function Controls() {
    const [rating, setRating] = useState(3);
    const [view, setView] = useState("preview");
    const [pin, setPin] = useState([]);
    const [quantity, setQuantity] = useState("3");

    return (
        <DemoPage eyebrow="LAB 03 · INTERACTIVE CONTROLS" title="Make compact controls clear and keyboard-ready." description="Rating, segmented choices, one-time codes, and numeric steppers show Chakra’s focused interaction components in practical states.">
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
                <DemoCard title="Rating group" description="Focusable star rating with a controlled value.">
                    <RatingGroup.Root count={5} value={rating} onValueChange={(details) => setRating(details.value)} colorPalette="purple">
                        <RatingGroup.Label>Rate this component</RatingGroup.Label>
                        <RatingGroup.HiddenInput />
                        <RatingGroup.Control>
                            {Array.from({ length: 5 }, (_, index) => <RatingGroup.Item key={index} index={index + 1}><RatingGroup.ItemIndicator><TbStar fill="currentColor" /></RatingGroup.ItemIndicator></RatingGroup.Item>)}
                        </RatingGroup.Control>
                    </RatingGroup.Root>
                    <Text color="fg.muted" fontSize="sm">Your rating: {rating} out of 5</Text>
                </DemoCard>

                <DemoCard title="Segment group" description="Choose one view from a short, related set of options.">
                    <SegmentGroup.Root value={view} onValueChange={(details) => setView(details.value)} colorPalette="purple">
                        <SegmentGroup.Indicator />
                        {views.map((item) => <SegmentGroup.Item key={item.value} value={item.value}><SegmentGroup.ItemText>{item.label}</SegmentGroup.ItemText><SegmentGroup.ItemHiddenInput /></SegmentGroup.Item>)}
                    </SegmentGroup.Root>
                    <Text color="fg.muted" fontSize="sm">Selected view: {view}</Text>
                </DemoCard>

                <DemoCard title="One-time code" description="Six linked fields with paste support and automatic focus movement.">
                    <PinInput.Root count={6} otp value={pin} onValueChange={(details) => setPin(details.value)}>
                        <PinInput.Label>Verification code</PinInput.Label>
                        <PinInput.HiddenInput />
                        <PinInput.Control>
                            <HStack gap="2">
                                {Array.from({ length: 6 }, (_, index) => <PinInput.Input key={index} index={index} aria-label={`Code digit ${index + 1}`} />)}
                            </HStack>
                        </PinInput.Control>
                    </PinInput.Root>
                    <Text color="fg.muted" fontSize="sm">{pin.length === 6 ? "Code entered. This is only a local demo." : "Enter or paste six digits."}</Text>
                </DemoCard>

                <DemoCard title="Number input" description="A bounded numeric field with increment and decrement controls.">
                    <Stack maxW="340px" width="full" gap="2">
                        <Text fontSize="sm" fontWeight="600">Items per page</Text>
                        <NumberInput.Root width="full" min={1} max={12} step={1} value={quantity} onValueChange={(details) => setQuantity(details.value)}>
                            <NumberInput.Input width="full" pr="12" />
                            <NumberInput.Control>
                                <NumberInput.IncrementTrigger aria-label="Increase items per page" />
                                <NumberInput.DecrementTrigger aria-label="Decrease items per page" />
                            </NumberInput.Control>
                        </NumberInput.Root>
                    </Stack>
                    <HStack p="3" rounded="lg" bg="purple.subtle" color="purple.fg"><Box fontWeight="700">{quantity}</Box><Text fontSize="sm">items shown in the preview</Text></HStack>
                </DemoCard>
            </SimpleGrid>
        </DemoPage>
    );
}
