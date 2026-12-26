import { useState } from "react";
import { Box, Combobox, createListCollection, createTreeCollection, HStack, Listbox, Portal, SimpleGrid, Stack, Text, useFilter, useListCollection, TreeView } from "@chakra-ui/react";
import { TbCheck, TbSearch, TbFolder, TbFile } from "react-icons/tb";
import { DemoCard, DemoPage } from "../../components/DemoShell";

const frameworks = [
    { label: "React", value: "react", kind: "Library" },
    { label: "Chakra UI", value: "chakra-ui", kind: "Design system" },
    { label: "Vue", value: "vue", kind: "Framework" },
    { label: "Svelte", value: "svelte", kind: "Framework" },
    { label: "Angular", value: "angular", kind: "Framework" },
    { label: "Solid", value: "solid", kind: "Framework" },
];

const tools = createListCollection({
    items: [
        { label: "Combobox", value: "combobox" },
        { label: "Listbox", value: "listbox" },
        { label: "TreeView", value: "tree-view" },
        { label: "TagsInput", value: "tags-input" },
        { label: "DatePicker", value: "date-picker" },
    ],
});

const workspaceTree = createTreeCollection({
    rootNode: {
        id: "root",
        name: "Prism workspace",
        children: [
            { id: "inputs", name: "Inputs", children: [{ id: "date-picker", name: "Date picker" }, { id: "color-picker", name: "Color picker" }] },
            { id: "collections", name: "Collections", children: [{ id: "combobox", name: "Combobox" }, { id: "listbox", name: "Listbox" }] },
            { id: "controls", name: "Controls", children: [{ id: "rating", name: "Rating group" }, { id: "segments", name: "Segment group" }] },
        ],
    },
    nodeToValue: (node) => node.id,
    nodeToString: (node) => node.name,
    nodeToChildren: (node) => node.children ?? [],
});

export default function Collections() {
    const [selectedFramework, setSelectedFramework] = useState([]);
    const [selectedTools, setSelectedTools] = useState(["combobox"]);
    const { contains } = useFilter({ sensitivity: "base" });
    const { collection, filter } = useListCollection({
        initialItems: frameworks,
        itemToString: (item) => item.label,
        itemToValue: (item) => item.value,
        filter: contains,
    });

    return (
        <DemoPage eyebrow="LAB 02 · COLLECTIONS" title="Help people find and organize choices." description="These patterns work with collections of options and nested data. Try filtering, selecting multiple values, and expanding the tree with keyboard or pointer.">
            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5">
                <DemoCard title="Searchable Combobox" description="Collection-backed filtering with accessible option navigation.">
                    <Combobox.Root collection={collection} onInputValueChange={(details) => filter(details.inputValue)} value={selectedFramework} onValueChange={(details) => setSelectedFramework(details.value)}>
                        <Combobox.Label>Choose a framework</Combobox.Label>
                        <Combobox.Control>
                            <Combobox.Input placeholder="Search frameworks..." />
                            <Combobox.IndicatorGroup><Combobox.ClearTrigger /><Combobox.Trigger aria-label="Show framework options" /></Combobox.IndicatorGroup>
                        </Combobox.Control>
                        <Portal>
                            <Combobox.Positioner>
                                <Combobox.Content>
                                    <Combobox.Empty>No matching frameworks</Combobox.Empty>
                                    {collection.items.map((item) => <Combobox.Item key={item.value} item={item}><Combobox.ItemText>{item.label}</Combobox.ItemText><Combobox.ItemIndicator><TbCheck /></Combobox.ItemIndicator></Combobox.Item>)}
                                </Combobox.Content>
                            </Combobox.Positioner>
                        </Portal>
                    </Combobox.Root>
                    <Text color="fg.muted" fontSize="xs">Selected value: {selectedFramework[0] || "none"}</Text>
                </DemoCard>

                <DemoCard title="Multi-select Listbox" description="Choose multiple tools from a persistent list of options.">
                    <Listbox.Root collection={tools} selectionMode="multiple" value={selectedTools} onValueChange={(details) => setSelectedTools(details.value)}>
                        <Listbox.Label>Included in this lab</Listbox.Label>
                        <Listbox.Content borderWidth="1px" borderColor="border" rounded="xl" p="1">
                            {tools.items.map((item) => <Listbox.Item key={item.value} item={item} px="3" py="2"><Listbox.ItemText>{item.label}</Listbox.ItemText><Listbox.ItemIndicator><TbCheck /></Listbox.ItemIndicator></Listbox.Item>)}
                        </Listbox.Content>
                    </Listbox.Root>
                    <Text color="fg.muted" fontSize="xs">Selected: {selectedTools.length ? selectedTools.join(", ") : "none"}</Text>
                </DemoCard>

                <DemoCard title="TreeView" description="Expandable hierarchical data with multi-select support.">
                    <TreeView.Root collection={workspaceTree} selectionMode="multiple" defaultExpandedValue={["inputs", "collections"]} colorPalette="purple">
                        <TreeView.Label fontSize="sm" fontWeight="600">Project components</TreeView.Label>
                        <TreeView.Tree>
                            <TreeView.Node
                                showIndentGuide
                                render={({ node, nodeState }) => nodeState.isBranch ? (
                                    <TreeView.BranchControl>
                                        <TreeView.BranchIndicator><TbFolder /></TreeView.BranchIndicator>
                                        <TreeView.BranchText>{node.name}</TreeView.BranchText>
                                    </TreeView.BranchControl>
                                ) : (
                                    <TreeView.Item>
                                        <TreeView.ItemIndicator><TbCheck /></TreeView.ItemIndicator>
                                        <TreeView.ItemText><HStack gap="2"><TbFile />{node.name}</HStack></TreeView.ItemText>
                                    </TreeView.Item>
                                )}
                            />
                        </TreeView.Tree>
                    </TreeView.Root>
                    <Text color="fg.muted" fontSize="xs">Use arrow keys to move through branches and items.</Text>
                </DemoCard>

                <DemoCard title="Collection behavior" description="The same data model can support search, selection, and keyboard interaction.">
                    <Stack gap="3">
                        {[[TbSearch, "Search", "Filter a collection as the input changes."], [TbCheck, "Selection", "Control chosen values from React state."], [TbFolder, "Hierarchy", "Expose nested relationships through a tree." ]].map(([Icon, title, text]) => <HStack key={title} align="start" gap="3" p="3" rounded="lg" bg="bg.subtle"><Box pt="0.5" color="purple.600"><Icon /></Box><Box><Text fontSize="sm" fontWeight="700">{title}</Text><Text fontSize="xs" color="fg.muted">{text}</Text></Box></HStack>)}
                    </Stack>
                </DemoCard>
            </SimpleGrid>
        </DemoPage>
    );
}
