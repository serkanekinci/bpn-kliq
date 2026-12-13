import Control from './Control';
import Empty from './Empty';
import Family from './Family';
import FamilyActive from './FamilyActive';
import FamilyInactive from './FamilyInactive';
import Journey from './Journey';
import Shield from './Shield';
import ShieldActive from './ShieldActive';
import ShieldInactive from './ShieldInactive';

export const familyEmptyAssets = {
    journey: Journey,
    control: Control,
    empty: Empty,
    family: Family,
    shield: Shield,
    familyActive: FamilyActive,
    familyInactive: FamilyInactive,
    shieldInactive: ShieldInactive,
    shieldActive: ShieldActive,
} as const;
