import { Link } from "react-router-dom";


const Login = () => {
  const styles = {
    hero: {
      backgroundColor: "#f3f4f6", // Tailwind bg-base-200
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "2rem",
    },
    heroContent: {
      display: "flex",
      flexDirection: "column-reverse",
      alignItems: "center",
      maxWidth: "900px",
      width: "100%",
      gap: "2rem",
    },
    textSection: {
      textAlign: "center",
      marginBottom: "2rem",
    },
    heading: {
      fontSize: "3rem",
      fontWeight: "bold",
      marginBottom: "1rem",
    },
    paragraph: {
      padding: "1rem 0",
      color: "#4b5563", // gray-700
    },
    card: {
      backgroundColor: "#ffffff", // base-100
      maxWidth: "400px",
      width: "100%",
      padding: "2rem",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      borderRadius: "0.5rem",
    },
    input: {
      width: "100%",
      padding: "0.5rem 1rem",
      marginBottom: "1rem",
      borderRadius: "0.25rem",
      border: "1px solid #d1d5db", // gray-300
      fontSize: "1rem",
    },
    button: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#374151", // neutral
      color: "#ffffff",
      border: "none",
      borderRadius: "0.25rem",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "1rem",
    },
    link: {
      color: "#3b82f6", // blue-500
      textDecoration: "underline",
      cursor: "pointer",
      fontSize: "0.875rem",
    },
  };

  return (
    <div style={styles.hero}>
      <div style={styles.heroContent}>
        <div style={styles.textSection}>
          <h1 style={styles.heading}>Login now!</h1>
          <p style={styles.paragraph}>
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae
            et a id nisi.
          </p>
        </div>

        <div style={styles.card}>
          <fieldset>
            <label>Email</label>
            <input type="email" style={styles.input} placeholder="Email" />

            <label>Password</label>
            <input type="password" style={styles.input} placeholder="Password" />

            <div>
              <a style={styles.link}>Forgot password?</a>
            </div>

            <button style={styles.button}>Login</button>
             <Link to="/register">
              <button style={styles.button}>Create Account</button>
            </Link>  
          </fieldset>
        </div>
      </div>
    </div>
  );
};
export default Login;
