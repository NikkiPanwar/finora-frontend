import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Finora Store</h2>
                <p>Please login to your account</p>
                <form>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="enter your email" />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="enter your password" />
                    </div>

                    <div className="form-options">
                        <label>
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <a href="#">Forgot Password</a>
                    </div>

                    <button type="button" onClick={() => navigate("/home")}>Login</button>
                </form>
                <p>Don't have account?</p>
                <Link to="/signup">Register</Link>
            </div>
        </div>
    );
}

export default Login;