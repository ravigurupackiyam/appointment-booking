import { useState } from "react"
import FormField from '../components/FormField';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({ message: '', fields: {} });
    const [submitting, setSubmitting] = useState(false);

    const set = (key) => (e) => {
        console.log(key, e);
    }

    const handleSubmit = () => {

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