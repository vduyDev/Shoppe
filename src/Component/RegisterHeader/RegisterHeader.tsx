import { useMatch } from "react-router-dom";


function RegisterHeader() {
      const pathParam = useMatch("Login");
  return (
    <header >
        <nav className=" py-5 flex m-auto justify-between align-middle container">
          <div className=" flex">
            <div className="mr-2  text-[#ee4d2d]">Shopee</div>
            <div>{pathParam ? "Đăng ký" : "Đăng Nhập"}</div>
          </div>
          <a className="text-[#ee4d2d] text-sm inline-block">Bạn cần giúp đỡ ?</a>
        </nav>
    </header>
  );
}

export default RegisterHeader;
