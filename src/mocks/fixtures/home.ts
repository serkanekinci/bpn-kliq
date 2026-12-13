import {theme} from '@/theme';
import type {Campaign} from '@/types/campaign';
import {tryMoney} from '@/types/money';

export const home = {
    kliqId: '5102020200',
    iban: 'TR12 0850 1111 0112 0113 0114 05',
    initials: 'ZK',
    balance: tryMoney(25550000),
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
    ] satisfies Campaign[],
    transactions: [
        {
            id: 'home-1',
            title: 'Starbucks Coffee',
            subtitleKey: 'transactions.outgoing' as const,
            date: '2025-03-16T12:07:00+03:00',
            amount: tryMoney(-9000),
            icon: 'outgoing' as const,
        },
        {
            id: 'home-2',
            title: 'Garanti BBVA',
            subtitleKey: 'transactions.bankLoad' as const,
            date: '2025-03-12T11:40:00+03:00',
            amount: tryMoney(240000),
            icon: 'garanti' as const,
        },
    ],
};
