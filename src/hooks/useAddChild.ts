import {useState} from 'react';
import {familyService} from '@/services/family.service';
import type {InviteResult} from '@/types/family';
import {isValidTckn} from '@/utils/identity';
import {PHONE_COUNTRIES, type PhoneCountry} from '@/utils/phone';
import {useAction} from './useAction';

export function useAddChild() {
    const [country, setCountry] = useState<PhoneCountry>(PHONE_COUNTRIES[0]);
    // Undefined means untouched; an empty string means the user cleared the field.
    const [phone, setPhone] = useState<string>();
    const [identityNumber, setIdentityNumber] = useState<string>();
    const [result, setResult] = useState<InviteResult>();
    const invite = useAction(familyService.inviteChild);
    const phoneValid =
        phone !== undefined && phone.length >= country.minDigits && phone.length <= country.maxDigits;
    const identityValid = identityNumber !== undefined && isValidTckn(identityNumber);
    const ready = phoneValid && identityValid;

    function selectCountry(next: PhoneCountry) {
        setCountry(next);
        if (next.code !== country.code) setPhone(undefined);
    }

    async function submit() {
        if (!ready) return;
        const response = await invite.run({
            identityNumber,
            phone: `${country.code} ${phone}`,
            countryCode: country.code,
        });
        if (response.status === 'success') setResult(response.data);
    }

    return {
        country,
        selectCountry,
        phone: phone ?? '',
        setPhone,
        identityNumber: identityNumber ?? '',
        setIdentityNumber,
        ready,
        phoneInvalid: phone !== undefined && !phoneValid,
        identityInvalid: identityNumber !== undefined && !identityValid,
        result,
        clearResult: () => setResult(undefined),
        submit,
        loading: invite.loading,
        error: invite.error,
    };
}
