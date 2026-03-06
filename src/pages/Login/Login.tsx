import {Link, useNavigate} from "react-router-dom";
import {FormEvent, useContext, useState} from "react";
import {useMutation} from "@tanstack/react-query";
import {login} from "../../apis/auth.api.ts";
import {AppContext} from "../../context/app.context.tsx";
import {path} from "../../constants/path.ts";

interface LoginData {
    username: string,
    password: string,
}

function Login() {

    const {setIsAuthentication} = useContext(AppContext);
    const navigate = useNavigate();
    const [loginData, setLoginData] = useState<LoginData>({username: 'emilys', password: 'emilyspass'});
    const loginMutation = useMutation({
        mutationFn: (body: LoginData) => login(body),
        onSuccess: (data) => {
            console.log(data);
            setIsAuthentication(true);
            navigate('/');
        }
    })
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        loginMutation.mutate(loginData);
    }
    return (
        <div className=" bg-orange py-[80px] ">
            <div className="container m-auto  flex align-middle  md:justify-end  justify-center">
                <div className="  p-4 min-w-80 bg-white rounded-lg">
                    <form action="" onSubmit={e => handleSubmit(e)}>
                        <div>Đăng Nhập</div>
                        <div className="mt-5">
                            <input
                                placeholder="Email"
                                value={loginData.username}
                                onChange={e => setLoginData({...loginData, username: e.target.value})}
                                className="w-full  outline-none  border  focus:border-gray-500 border-gray-300 p-1"
                            />
                            <div className="min-h-[1rem] text-sm"></div>
                        </div>
                        <div className="">
                            <input
                                placeholder="Password"
                                value={loginData.password}
                                onChange={e => setLoginData({...loginData, password: e.target.value})}
                                className="w-full  outline-none  border  focus:border-gray-500 border-gray-300 p-1"
                                type="password"
                            />
                            <div className="min-h-[1.5rem] text-sm"></div>
                        </div>
                        <div>
                            <button type="submit" className="w-full py-2 bg-red-500 text-sm text-white">
                                Đăng nhập
                            </button>
                        </div>
                        <div className="mt-3 text-center">
                            <span className="text-sm">Bạn chưa có tài khoản? </span>
                            <Link className="text-sm text-orange" to={path.register}>
                                Đăng ký
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
