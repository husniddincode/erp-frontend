import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import type { LoginForm as LoginFormValues } from "../types/login.type";
import { useLogin } from "../hooks/api/useLogin";
import { setItem } from "../utils/localstorage";
import { toast } from "react-toastify";

const perks = [
  "Barcha kurslaringizga bir joydan kirish",
  "Davomatingiz va natijalaringizni kuzating",
  "Mentorlar bilan to'g'ridan-to'g'ri aloqa",
];

const Login = () => {
  const form = useForm<LoginFormValues>();
  const { mutateAsync, isSuccess, data, isPending } = useLogin();
  const [passwordFieldType, setPasswordFieldType] = useState("password");
  const {
    formState: { errors },
  } = form;

  const onSubmit = (values: LoginFormValues) => {
    mutateAsync(values);
  };

  useEffect(() => {
    if (isSuccess) {
      const token: string = data?.data?.data?.tokens?.accessToken;
      setItem(token);
      toast.success("Tizimga muvaffaqiyatli kirdingiz");
      setTimeout(() => {
        window.location.replace("/");
      }, 1500);
    }
  }, [isSuccess]);

  return (
    <div className="flex min-h-screen flex-col-reverse bg-white lg:flex-row">
      {/* Forma paneli - chapda */}
      <main className="flex w-full flex-col px-6 py-10 sm:px-12 lg:w-1/2">
        <div className="flex justify-end">
          <Link
            to="/"
            className="flex items-center gap-x-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-800"
          >
            <Icon.arrowLeft />
            Bosh sahifaga
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Hisobingizga kiring
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Davom etish uchun email va parolingizni kiriting.
          </p>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8 flex flex-col gap-y-5"
            noValidate
          >
            <Input
              name="email"
              type="email"
              form={form}
              placeholder="aziz@example.com"
              label="Email"
              required
              leftIcon={<Icon.mail />}
              error={errors.email?.message}
              rules={{
                required: "Email kiritilishi shart",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Email manzil noto'g'ri kiritilgan",
                },
              }}
            />

            <Input
              name="password"
              type={passwordFieldType}
              form={form}
              placeholder="Parolingizni kiriting"
              label="Parol"
              required
              error={errors.password?.message}
              leftIcon={<Icon.passwordIcon />}
              rules={{
                required: "Parol kiritilishi shart",
                minLength: {
                  value: 6,
                  message: "Parol kamida 6 ta belgidan iborat bo'lishi kerak",
                },
              }}
              rightIcon={
                <button
                  type="button"
                  className="cursor-pointer"
                  onClick={() =>
                    setPasswordFieldType(
                      passwordFieldType === "password" ? "text" : "password",
                    )
                  }
                >
                  {passwordFieldType === "password" ? (
                    <Icon.eye />
                  ) : (
                    <Icon.eyeOff />
                  )}
                </button>
              }
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-x-2 text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 cursor-pointer rounded border-slate-300 text-blue-600 focus:ring-blue-200"
                />
                Meni eslab qol
              </label>
              <a
                href="#"
                className="font-medium text-blue-600 hover:underline"
              >
                Parolni unutdingizmi?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={isPending}
              rightIcon={<Icon.arrowRight />}
              className="cursor-pointer"
            >
              Kirish
            </Button>
          </form>

          <div className="my-7 flex items-center gap-x-4">
            <span className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium tracking-widest text-slate-400">
              YOKI
            </span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="google" fullWidth leftIcon={<Icon.google />}>
              Google
            </Button>
            <Button variant="apple" fullWidth leftIcon={<Icon.apple />}>
              Apple
            </Button>
          </div>

          <p className="mt-7 text-center text-sm text-slate-500">
            Hisobingiz yo&rsquo;qmi?{" "}
            <Link
              to="/register"
              className="font-semibold text-blue-600 hover:underline"
            >
              Ro&rsquo;yxatdan o&rsquo;tish
            </Link>
          </p>
        </div>
      </main>

      {/* Brend paneli - o'ngda */}
      <aside className="relative flex w-full flex-col justify-between bg-linear-to-br from-blue-600 via-blue-600 to-indigo-700 p-10 text-white lg:w-1/2 lg:p-14">
        <div className="flex items-center gap-x-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
            <Icon.graduationCap />
          </span>
          <span className="text-lg font-semibold">Smart English</span>
        </div>

        <div className="max-w-md py-10 lg:py-0">
          <h1 className="text-4xl font-bold leading-tight">
            Yana ko&rsquo;rishganimizdan xursandmiz.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-blue-100">
            Hisobingizga kirib, kurslaringizni davom ettiring va
            o&rsquo;qish jarayoningizni kuzatib boring.
          </p>

          <ul className="mt-8 flex flex-col gap-y-4">
            {perks.map((item) => (
              <li key={item} className="flex items-center gap-x-3 text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white">
                  <Icon.check />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between text-sm text-blue-100">
          <span>© 2026 Smart English</span>
          <span>Yordam kerakmi?</span>
        </div>
      </aside>
    </div>
  );
};

export default Login;
