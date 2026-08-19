import { Link } from "react-router-dom";

const LoginForm = () => {
  return (
    <div style={{padding:"20px",paddingTop:"40px",boxShadow:"5px 5px 2px black", height: "100%", flex: "1" , gap:"10px",textAlign:"center"}}>
      <div className="shadow-sm p-4 " style={{borderRadius:"10px"}}>
        <h1 style={{fontSize:"23px", fontWeight:"bold"}}>Login</h1>
      <p style={{fontSize:"10px"}}>Enter your credentials to access your account..</p>
      <form style={{textAlign:"start"}}>
        <label htmlFor="Name">UserName</label><br />
        <input style={{marginBottom:"7px ",width:"100%", padding:"5px"}} type="text" placeholder="Enter Username" /><br />
        <label htmlFor="Password">Password</label><br />
        <input style={{marginBottom:"7px ",width:"100%", padding:"5px"}} type="password" placeholder="Enter Password" /><br />
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{display:"flex",gap:"2px",marginBottom:"12px"}}>
                <input   type="checkbox"/>
                <span style={{fontSize:"12px"}}>Remember me</span>
            </div>
            <Link to={"/Reset-Password"} style={{fontSize:"12px"}}>Forgot password?</Link>
        </div>
        <button type="submit" style={{width:"100%",outline:"none",border:"none",backgroundColor:"#2978e7",color:"white", padding:"5px"}}>Login</button>
      </form>
      </div>
    </div>
  );
};

export default LoginForm;
