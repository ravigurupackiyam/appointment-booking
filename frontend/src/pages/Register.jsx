import React from 'react'
import { useState } from "react"
import FormField from '../components/FormField';
import { getErrors } from '../api/client';
import { Link, useNavigate } from 'react-router-dom';
import { homePathFor, useAuth } from '../context/AuthContext';

function Register() {
    const { register } = useAuth();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'customer',
    });
    const [errors, setErrors] = useState({ message: '', fields: {} });
    const [submitting, setSubmitting] = useState(false);

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;

        setSubmitting(true);
        setErrors({ message: '', fields: {} });

        try {
            const user = await register(form);
            navigate(homePathFor(user), { replace: true });
        }
        catch (err){
            setErrors(getErrors(err));
        }
        finally {
            setSubmitting(false);
        }
    }
    return (
        <div className="card auth-card">
            <h1>Create account</h1>
            <form onSubmit={handleSubmit} noValidate>
                <div className="role-toggle">
                    {[
                        ['customer', 'I want to book'],
                        ['provider', 'I offer services'],
                    ].map(([value, label]) => (
                        <label key={value} className={form.role === value ? 'active' : ''}>
                            <input
                                type="radio"
                                name="role"
                                value={value}
                                checked={form.role === value}
                                onChange={set('role')}
                            />
                            {label}
                        </label>
                    ))}
                </div>

                <FormField label="Name" error={errors.fields.name}>
                    <input value={form.name} onChange={set('name')} autoComplete="name" required />
                </FormField>

                <FormField label="Email" error={errors.fields.email}>
                    <input type="email" value={form.email} onChange={set('email')} autoComplete="email" required />
                </FormField>

                <FormField label="Password (min 8 characters)" error={errors.fields.password}>
                    <input type="password" value={form.password} onChange={set('password')} autoComplete="new-password" required />
                </FormField>

                <FormField label="Confirm password" error={errors.fields.password_confirmation}>
                    <input type="password" value={form.password_confirmation} onChange={set('password_confirmation')} autoComplete="new-password" required />
                </FormField>

                {errors.message && !Object.keys(errors.fields).length && (
                    <p className="field-error">{errors.message}</p>
                )}

                <button className="btn btn-block" disabled={submitting}>
                    {submitting ? 'Creating account…' : 'Sign up'}
                </button>
            </form>
            <p className="muted center">
                Already registered? <Link to="/login">Log in</Link>
            </p>
        </div>
    )
}

export default Register