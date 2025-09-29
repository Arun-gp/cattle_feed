// src/pages/Login.tsx
import { signInWithGoogle } from "../firebaseAuth";

const Login = () => {
  const handleGoogleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      console.log("Logged in user:", user);
      // Redirect to dashboard
      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed: " + (err as Error).message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login</h1>
      <button onClick={handleGoogleSignIn} style={{ padding: "10px 20px", marginTop: "20px" }}>
        Continue with Google
      </button>
    </div>
  );
};

export default Login;
