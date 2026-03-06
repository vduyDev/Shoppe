import {useForm} from "react-hook-form";
import {Link} from "react-router-dom";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {schema} from "src/utils/schema";
import classNames from "classnames";
import {useMutation} from "@tanstack/react-query";
import {registerAccount} from "src/apis/auth.api";

type FormData = z.infer<typeof schema>;

function Register() {
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });
    const registerAccountMutaion = useMutation({
        mutationFn: (body: Omit<FormData, 'confirm_password'>) => registerAccount(body),
        onSuccess: (data) => {
            console.log(data.data);
        }
    })
    const onSubmit = handleSubmit(({email, password}) => {
        registerAccountMutaion.mutate({email, password})
    });

    return (
        <div className=" bg-orange py-[80px] ">
            <div className="container m-auto  flex align-middle  md:justify-end  justify-center">
                <div className=" p-4 min-w-80 bg-white rounded-lg ">
                    <form action="" onSubmit={onSubmit} noValidate>
                        <div>Đăng Ký</div>
                        <div className="mt-5">
                            <input
                                placeholder="Email"
                                className={classNames("w-full  outline-none  border text-sm focus:border-gray-500 border-gray-300 p-1", {
                                    'border-red-600 ': errors.email
                                })}
                                type="email"
                                {...register("email")}
                            />
                            <div className="min-h-[1.5rem]  text-red-600 text-sm">
                                {errors.email?.message}
                            </div>
                        </div>
                        <div className="">
                            <input
                                placeholder="Password"
                                className={classNames("w-full  outline-none  border text-sm focus:border-gray-500 border-gray-300 p-1", {
                                    'border-red-600 ': errors.password
                                })}
                                type="password"
                                autoComplete="on"
                                {...register("password")}
                            />
                            <div className="min-h-[1.5rem]  text-red-600 text-sm">
                                {errors.password?.message}
                            </div>
                        </div>
                        <div className="">
                            <input
                                placeholder="Confirm Password"
                                className={classNames("w-full  outline-none  border text-sm focus:border-gray-500 border-gray-300 p-1", {
                                    'border-red-600 ': errors.confirm_password
                                })}
                                type="password"
                                autoComplete="on"
                                {...register("confirm_password")}
                            />
                            <div className="min-h-[1.5rem]  text-red-600 text-sm">
                                {errors.confirm_password?.message}
                            </div>
                        </div>
                        <div>
                            <button className="w-full py-2 bg-red-500 text-sm text-white">
                                Đăng Ký
                            </button>
                        </div>
                        <div className="mt-3 text-center">
                            <span className="text-sm">Bạn đã có tài khoản?</span>
                            <Link className="text-sm text-orange" to={"/login"}>
                                {" "}
                                Đăng nhập
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;
