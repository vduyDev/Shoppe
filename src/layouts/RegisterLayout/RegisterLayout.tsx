import { ReactNode } from "react";
import Footer from "src/Component/Footer";
import RegisterHeader from "src/Component/RegisterHeader";


interface Props {
  children: ReactNode;
}

function RegisterLayout({ children }: Props) {
  return (
    <div>
      <RegisterHeader />
      {children}
      <Footer/>
    </div>
  );
}

export default RegisterLayout;
