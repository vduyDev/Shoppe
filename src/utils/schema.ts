import {z} from "zod";

export const schema = z
    .object({
        email: z
            .string()
            .min(1, "Email không được bỏ trống")
            .email("Email không hợp lệ"),
        password: z
            .string()
            .min(1, "Password không được bỏ trống")
            .min(5, "Password ít nhất 5 ký tự"),
        confirm_password: z
            .string()
            .min(1, "Nhập lai Password không được bỏ trống"),
    })
    .refine((data) => data.confirm_password === data.password, {
        message: "Nhập lại password không trùng nhau",
        path: ["confirm_password"],
    });
