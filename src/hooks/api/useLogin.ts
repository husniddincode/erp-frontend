import axios from "../../config/axios";
import { useMutation } from "@tanstack/react-query";
import Endpoints from "../../config/endpoints";
import type { LoginForm } from "../../types/login.type";
import type { AxiosError } from "axios";
import { toast } from "react-toastify";

export const useLogin = () => {
  const onLogin = async (payload: LoginForm) => {
    const url = Endpoints.auth.login;
    return axios.post(url, payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  };

  const { mutateAsync, isPending, data, isSuccess } = useMutation({
    mutationKey: ["login"],
    mutationFn: async (data: LoginForm) => await onLogin(data),
    onError: (error: AxiosError) => {
      if (error.status === 401) {
        toast.error("Email yoki parol noto'g'ri");
        return;
      }
      if (error.status === 404) {
        toast.error("Bunday foydalanuvchi topilmadi");
        return;
      }
      toast.error("Xatolik yuz berdi. Qaytadan urinib ko'ring");
    },
  });

  return { mutateAsync, data, isPending, isSuccess };
};
