import React, { useState } from "react";
import { registerUser } from "../service/UserService";


const RegisterUser = () => {
	const [form, setForm] = useState({ username:'', email:'', phonenumber:'', gender:'', password:'', confirmPassword:'' });
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const [modal, setModal] = useState(null);

	// Live validation
	const validateField = (field, value) => {
		let error = "";
		if (field === "username") {
			if (!value) error = 'Username is required';
			else if (value.length < 6) error = 'Username must be at least 6 characters';
		}
		if (field === "email") {
			if (!value) error = 'Email is required';
			else {
				const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
				if (!re.test(value)) error = 'Enter a valid email';
			}
		}
		if (field === "phonenumber") {
			if (!value) error = 'Phone number is required';
			else if (!/^\d{10}$/.test(value)) error = 'Phone number must be exactly 10 digits';
		}
		if (field === "gender") {
			if (!value) error = 'Gender is required';
		}
		if (field === "password") {
			if (!value) error = 'Password is required';
			else {
				const strong = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}/;
				if (!strong.test(value)) error = 'Password must be at least 6 chars and include upper, lower, digit and special char';
			}
		}
		if (field === "confirmPassword") {
			if (!value) error = 'Confirm password is required';
			else if (value !== form.password) error = 'Passwords do not match';
		}
		return error;
	};

	const update = (k, v) => {
		setForm(prev => {
			const updated = { ...prev, [k]: v };
			setErrors(e => ({ ...e, [k]: validateField(k, v) }));
			if (k === "password" && updated.confirmPassword) {
				// revalidate confirmPassword if password changes
				setErrors(e => ({ ...e, confirmPassword: validateField("confirmPassword", updated.confirmPassword) }));
			}
			return updated;
		});
	};

	const validate = () => {
		const e = {};
		Object.keys(form).forEach(k => {
			e[k] = validateField(k, form[k]);
		});
		setErrors(e);
		return Object.values(e).every(val => !val);
	};

	const onSubmit = async (ev) => {
		ev.preventDefault();
		if (!validate()) return;
		setLoading(true);
		try {
			const payload = {
				username: form.username,
				email: form.email,
				phone_number: form.phonenumber,
				gender: form.gender,
				password: form.password
			};
			const resp = await registerUser(payload);
            console.log(resp);
			setModal({ title: 'Success', message: resp.message || 'Registration successful' });
		} catch (err) {
            console.log(err);
			const msg = err?.response?.data?.detail || 'Registration failed';
			setModal({ title: 'Error', message: msg });
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="card">
			<h2>Register</h2>
			<form onSubmit={onSubmit} noValidate>
						<div className="form-row">
							<label>Username</label>
							<input type="text" value={form.username} onChange={e=>update('username', e.target.value)} />
							{errors.username && <div className="error">{errors.username}</div>}
						</div>

						<div className="form-row">
							<label>Email</label>
							<input type="email" value={form.email} onChange={e=>update('email', e.target.value)} />
							{errors.email && <div className="error">{errors.email}</div>}
						</div>

						<div className="form-row">
							<label>Phone Number</label>
							<input type="text" value={form.phonenumber} onChange={e=>update('phonenumber', e.target.value)} />
							{errors.phonenumber && <div className="error">{errors.phonenumber}</div>}
						</div>

						<div className="form-row">
							<label>Gender</label>
							<select value={form.gender} onChange={e=>update('gender', e.target.value)}>
								<option value="">Select</option>
								<option value="male">Male</option>
								<option value="female">Female</option>
							</select>
							{errors.gender && <div className="error">{errors.gender}</div>}
						</div>

						<div className="form-row">
							<label>Password</label>
							<input type="password" value={form.password} onChange={e=>update('password', e.target.value)} />
							{errors.password && <div className="error">{errors.password}</div>}
						</div>

						<div className="form-row">
							<label>Confirm Password</label>
							<input type="password" value={form.confirmPassword} onChange={e=>update('confirmPassword', e.target.value)} />
							{errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
						</div>

						<div>
							<button className="btn" type="submit" disabled={loading}>{loading? 'Registering...':'Register'}</button>
						</div>
			</form>

			{modal && (
				<div className="modal-backdrop">
					<div className="modal">
						<h3>{modal.title}</h3>
						<p>{modal.message}</p>
						<div className="modal-actions">
							<button className="btn" onClick={()=>setModal(null)}>OK</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default RegisterUser;

