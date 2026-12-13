export const formatIban = (iban: string) => iban.replace(/(.{4})/g, '$1 ').trim();

export function getInitials(name: string) {
    const words = name.trim().split(/\s+/);
    return `${words[0]?.[0] ?? ''}${words[words.length - 1]?.[0] ?? ''}`;
}
