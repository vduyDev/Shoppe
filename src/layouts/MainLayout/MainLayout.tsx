
import { ReactNode } from "react";
import Footer from "src/Component/Footer";
import Header from "src/Component/Header";

interface Props {
    children?: ReactNode;
  }
function MainLayout({children}: Props) {
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export default MainLayout;
