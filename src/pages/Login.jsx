import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
    const signIn = async () => {
        const provider=new GoogleAuthProvider();
        await signInWithPopup(auth,provider);
    };

    return (
        <div className="flex items-center justify-center h-screen">
            <button onClick={signIn} className="px-6 py-3 bg-blue-600 text-white rounded-lg">
                Sign In with Google
            </button>
        </div>
    );
}

export default Login;