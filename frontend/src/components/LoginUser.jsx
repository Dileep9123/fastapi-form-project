import React, { useState } from "react";
import { loginUser } from "../service/UserService";


const LoginUser = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const [modal, setModal] = useState(null); // { title, message }

	// Live validation
	const validateField = (field, value) => {
		let error = "";
		if (field === "email") {
			if (!value) error = "Email is required";
			else {
				const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
				if (!re.test(value)) error = "Enter a valid email";
			}
		}
		if (field === "password") {
			if (!value) error = "Password is required";
		}
		return error;
	};

	const handleChange = (field, value) => {
		if (field === "email") setEmail(value);
		if (field === "password") setPassword(value);
		setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
	};

	const validate = () => {
		const e = {};
		e.email = validateField("email", email);
		e.password = validateField("password", password);
		setErrors(e);
		return !e.email && !e.password;
	};

	const onSubmit = async (ev) => {
		ev.preventDefault();
		if (!validate()) return;
		setLoading(true);
		try {
			const resp = await loginUser({ email, password });
            console.log(resp);
			setModal({ title: "Success", message: resp.message || "Login successful" });
		} catch (err) {
            console.log(err);
			const msg = err?.response?.data?.detail || "Login failed";
			setModal({ title: "Error", message: msg });
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="card">
			<h2>Login</h2>
			<form onSubmit={onSubmit} noValidate>
						<div className="form-row">
							<label htmlFor="email">Email</label>
							<input id="email" type="email" value={email} onChange={(e)=>handleChange("email", e.target.value)} />
							{errors.email && <div className="error">{errors.email}</div>}
						</div>

						<div className="form-row">
							<label htmlFor="password">Password</label>
							<input id="password" type="password" value={password} onChange={(e)=>handleChange("password", e.target.value)} />
							{errors.password && <div className="error">{errors.password}</div>}
						</div>

						<div>
							<button className="btn" type="submit" disabled={loading}>{loading? 'Logging...':'Login'}</button>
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

export default LoginUser;

