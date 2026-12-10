import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client, { getErrors } from '../../api/client';
import FormField from '../../components/FormField';
import { useAuth } from '../../context/AuthContext';
import { TIMEZONES } from '../../utils/timezones';

export default function ProviderProfile() {
    const { user, refreshUser } = useAuth();
    const navigate = useNavigate();
    const existing = user.provider;
    const isNew = !existing;

    const [form, setForm] = useState({
        business_name: existing?.business_name ?? '',
        bio: existing?.bio ?? '',
        phone: existing?.phone ?? '',
        timezone: existing?.timezone ?? 'Asia/Kolkata',
        is_active: existing ? Boolean(existing.is_active) : true,
    });
    const [errors, setErrors] = useState({ message: '', fields: {} });
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const set = (key) => (e) => {
        setSaved(false);
        setForm((f) => ({ ...f, [key]: e.target.value }));
    };

    const zones = TIMEZONES.includes(form.timezone) ? TIMEZONES : [form.timezone, ...TIMEZONES];
    const timezoneChanged = !isNew && form.timezone !== existing?.timezone;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (saving) return;

        setSaving(true);
        setSaved(false);
        setErrors({ message: '', fields: {} });
        try {
            if (isNew) {
                await client.post('/provider/profile', form);
                await refreshUser();
                navigate('/provider', { replace: true });
            }
            else {
                await client.put('/provider/profile', form);
                await refreshUser();
                setSaved(true);
            }
        } catch (err) {
            setErrors(getErrors(err));
        } finally {
            setSaving(false);
        }

    }
    return (
        <div className="card narrow">
            <h1>{isNew ? 'Set up your business' : 'Business profile'}</h1>
            {isNew && <p className="muted">Customers will see this on your booking page.</p>}

            <form onSubmit={handleSubmit} noValidate>
                <FormField label="Business name" error={errors.fields.business_name}>
                    <input value={form.business_name} onChange={set('business_name')} maxLength={255} required />
                </FormField>

                <FormField label="About (optional)" error={errors.fields.bio}>
                    <textarea rows={4} value={form.bio} onChange={set('bio')} maxLength={2000} />
                </FormField>

                <FormField label="Phone (optional)" error={errors.fields.phone}>
                    <input value={form.phone} onChange={set('phone')} maxLength={20} />
                </FormField>

                <FormField label="Timezone" error={errors.fields.timezone}>
                    <select value={form.timezone} onChange={set('timezone')}>
                        {zones.map((z) => <option key={z} value={z}>{z}</option>)}
                    </select>
                </FormField>

                {timezoneChanged && (
                    <p className="notice">
                        Your weekly hours are stored as clock times (like 9:00 AM) and are read in this timezone.
                        Changing it moves your working hours to the new zone. Existing appointments keep their exact time.
                    </p>
                )}

                {!isNew && (
                    <label className="check-row">
                        <input
                            type="checkbox"
                            checked={form.is_active}
                            onChange={(e) => { setSaved(false); setForm((f) => ({ ...f, is_active: e.target.checked })); }}
                        />
                        Accepting new bookings (untick to hide your page from customers)
                    </label>
                )}

                {errors.message && !Object.keys(errors.fields).length && (
                    <p className="field-error">{errors.message}</p>
                )}
                {saved && <p className="success-text">Profile saved.</p>}

                <button className="btn btn-block" disabled={saving}>
                    {saving ? 'Saving…' : isNew ? 'Create profile' : 'Save changes'}
                </button>
            </form>
        </div>
    )
}