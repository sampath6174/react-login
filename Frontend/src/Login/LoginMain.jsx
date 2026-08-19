import LoginForm from "./LoginForm";
import LoginPoster from "./LoginPoster";

const LoginMain = () => {
  return (
    <div style={{height:"100vh", width:"100vw"}} className="d-flex justify-content-center align-items-center">
    <div style={{ border:"2px solid black",height:"85vh",width:"50vw", borderRadius:"20px", display:"flex",overflow:"hidden "}}>
        <LoginPoster/>
        <LoginForm/>
    </div>
    </div>
  );
};

export default LoginMain;
