import { useState } from "react"
import FormField from '../components/FormField';
import { getErrors } from '../api/client';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { homePathFor, useAuth } from '../context/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({ message: '', fields: {} });
    const [submitting, setSubmitting] = useState(false);

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;

        setSubmitting(true);
        setErrors({ message: '', fields: {} });
        try {
            const user = await login(form.email, form.password);
            navigate(location.state?.from?.pathname || homePathFor(user), { replace: true });
        } catch (err) {
            setErrors(getErrors(err));
        } finally {
            setSubmitting(false);
        }
    }
    return (
        <div className="card auth-card">
            <h1>Log in</h1>
            <form onSubmit={handleSubmit} noValidate>
                <FormField label="Email" error={errors.fields.email}>
                    <input type="email" value={form.email} onChange={set('email')} autoComplete="email" required />
                </FormField>

                <FormField label="Password" error={errors.fields.password}>
                    <input type="password" value={form.password} onChange={set('password')} autoComplete="current-password" required />
                </FormField>

                {errors.message && !Object.keys(errors.fields).length && (
                    <p className="field-error">{errors.message}</p>
                )}

                <button className="btn btn-block" disabled={submitting}>
                    {submitting ? 'Logging in…' : 'Log in'}
                </button>
            </form>

            <p className="muted center">
                New here? <Link to="/register">Create an account</Link>
            </p>
        </div>
    )
}