import { Link } from "react-router-dom";

function Signup() {

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Create Account</h2>
                <p>Join us and start shopping!!</p>
                <form>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="enter your full name" />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="enter your email" />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="enter your password" />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input type="password" placeholder="enter confirm password" />
                    </div>

                    <div className="form-options">
                        <label>
                            <input type="checkbox" />
                            Remember me
                        </label>
                    </div>

                    <button type="submit">Signup</button>
                </form>
                <p>Already have an account?</p>
                <Link to="/login">Login</Link>
            </div>
        </div>
    );
}

export default Signup;