export const home = {
  kliqId: '5102020200', iban: 'TR12 0850 1111 0112 0113 0114 05', initials: 'ZK', balance: '255.500,00 TL',
  campaigns: [
    { id: 'family', category: 'Finans İşlemleri', title: 'Çocuğunun Kliq Yolculuğu Başlasın!', description: 'Harçlığını yönetmeyi ve sorumlu harcama yapmayı güvenli şekilde öğrenebilsin.', colors: ['#0DC3EF', '#A372F6', '#FF566A'] },
    { id: 'tracking', category: 'Kliq Ailem', title: 'Harcamaları Birlikte Takip Edin', description: 'Çocuğunun hesap hareketlerini tek bir yerden kolayca incele.', colors: ['#6949FF', '#8875F4', '#3BCDB5'] },
    { id: 'permissions', category: 'Güvenli Alışveriş', title: 'Kontrol Her Zaman Sende', description: 'Kart limitlerini ve işlem yetkilerini ihtiyacına göre düzenle.', colors: ['#22BEB2', '#5A9CF0', '#926AF5'] },
  ],
  transactions: [
    { id: 'home-1', title: 'Starbucks Coffee', subtitle: 'Giden para', date: '16.03.2025 - 12:07', amount: '-90,00 TL', expense: true, icon: 'outgoing' as const },
    { id: 'home-2', title: 'Garanti BBVA', subtitle: 'Bankadan para yükleme', date: '12.03.2025 - 11:40', amount: '+2.400,00 TL', expense: false, icon: 'garanti' as const },
  ],
};
