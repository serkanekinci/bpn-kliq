import {theme} from '../theme';
import type {LocaleKey} from '../locales';

export const home = {
    kliqId: '5102020200',
    iban: 'TR12 0850 1111 0112 0113 0114 05',
    initials: 'ZK',
    balance: '255.500,00 TL',
    campaigns: [
        {
            id: 'family',
            categoryKey: 'home.campaign.finance',
            titleKey: 'home.campaign.journeyTitle',
            descriptionKey: 'home.campaign.journeyDescription',
            colors: [theme.colors.campaignSky, theme.colors.campaignLilac, theme.colors.campaignCoral],
        },
        {
            id: 'tracking',
            categoryKey: 'home.campaign.family',
            titleKey: 'home.campaign.trackingTitle',
            descriptionKey: 'home.campaign.trackingDescription',
            colors: [theme.colors.violet, theme.colors.campaignPurple, theme.colors.campaignTeal],
        },
        {
            id: 'permissions',
            categoryKey: 'home.campaign.safeShopping',
            titleKey: 'home.campaign.controlTitle',
            descriptionKey: 'home.campaign.controlDescription',
            colors: [
                theme.colors.campaignTurquoise,
                theme.colors.campaignBlue,
                theme.colors.campaignViolet,
            ],
        },
    ] satisfies {
        id: string;
        categoryKey: LocaleKey;
        titleKey: LocaleKey;
        descriptionKey: LocaleKey;
        colors: string[];
    }[],
    transactions: [
        {
            id: 'home-1',
            title: 'Starbucks Coffee',
            subtitleKey: 'transactions.outgoing' as LocaleKey,
            date: '16.03.2025 - 12:07',
            amount: '-90,00 TL',
            expense: true,
            icon: 'outgoing' as const,
        },
        {
            id: 'home-2',
            title: 'Garanti BBVA',
            subtitleKey: 'transactions.bankLoad' as LocaleKey,
            date: '12.03.2025 - 11:40',
            amount: '+2.400,00 TL',
            expense: false,
            icon: 'garanti' as const,
        },
    ],
};
