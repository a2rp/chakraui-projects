import { Box, Flex, Text } from "@chakra-ui/react";

const MetricCard = ({ label, value, note, change, icon: Icon, tone = "green" }) => <Box className="metric-card">
    <Flex justify="space-between" align="flex-start" gap={3}>
        <Box><Text className="metric-label">{label}</Text><Text className="metric-value">{value}</Text></Box>
        {Icon && <span className={`metric-icon ${tone}`}><Icon size={18} strokeWidth={1.8} /></span>}
    </Flex>
    <Flex className="metric-foot" align="center" gap={2} wrap="wrap">
        {change && <Text className={`metric-change ${change.startsWith("-") ? "negative" : "positive"}`}>{change}</Text>}
        {note && <Text className="metric-note">{note}</Text>}
    </Flex>
</Box>;

export default MetricCard;
