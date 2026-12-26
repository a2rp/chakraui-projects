import { Flex, Text } from "@chakra-ui/react";

export default function MemberAvatar({ member, size = "36px" }) {
    return (
        <Flex
            as="span"
            aria-label={member.name}
            role="img"
            align="center"
            justify="center"
            flexShrink="0"
            w={size}
            h={size}
            borderRadius="full"
            bg={`${member.color}.100`}
            color={`${member.color}.800`}
            borderWidth="1px"
            borderColor={`${member.color}.200`}
            fontSize="xs"
            fontWeight="800"
        >
            <Text as="span">{member.initials}</Text>
        </Flex>
    );
}
