import {useState} from 'react';
import {View} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {KliqAppMark} from '@/components/KliqAppMark';
import {Text} from '@/components/Text';
import type {FamilyMember} from '@/types/family';
import {getInitials} from '@/utils/string';
import {styles} from './style';

type Props = {
    member: Pick<FamilyMember, 'fullName' | 'avatarUrl' | 'status'>;
    large?: boolean;
};

export function MemberAvatar({member, large = false}: Props) {
    const size = large ? styles.largeAvatar.width : styles.avatar.width;
    const [failed, setFailed] = useState(false);
    const showImage = !!member.avatarUrl && !failed;
    return (
        <View style={[styles.wrap, large && styles.largeWrap]}>
            <View
                style={[
                    styles.avatar,
                    large && styles.largeAvatar,
                    !showImage && member.status !== 'ACTIVE' && styles.pendingAvatar,
                ]}
            >
                {showImage ? (
                    <SvgUri
                        uri={member.avatarUrl}
                        width={size}
                        height={size}
                        onError={() => setFailed(true)}
                    />
                ) : (
                    <Text
                        size={large ? 'md' : 'sm'}
                        weight="bold"
                        color={member.status !== 'ACTIVE' ? 'white' : 'ink'}
                    >
                        {getInitials(member.fullName)}
                    </Text>
                )}
            </View>
            <View style={[styles.badge, large && styles.largeBadge]}>
                <KliqAppMark size={large ? styles.largeBadge.width : styles.badge.width}/>
            </View>
        </View>
    );
}
