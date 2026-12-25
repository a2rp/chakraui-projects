import { Badge } from "@chakra-ui/react";

const StatusBadge = ({ children, tone = "neutral" }) => <Badge className={`status-badge ${tone}`}>{children}</Badge>;

export default StatusBadge;
