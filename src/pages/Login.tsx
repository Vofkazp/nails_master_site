import {useTranslation} from "react-i18next";
import {useEffect, useState} from "react";
import {InputPhone} from "@/shared/components/InputPhone.tsx";
import {InputPassword} from "@/shared/components/InputPassword.tsx";
import {Button} from "@/shared/components/Button.tsx";
import {ACCESS_TOKEN_KEY} from "@/context/functions.ts";
import {useNavigate} from "react-router";
import {useAuth} from "@/shared/services/AuthService.ts";

export const Login = () => {
  const {t} = useTranslation();
  const [formData, setFormData] = useState({
    phone: {value: "+380635404569", status: true},
    password: {value: "Qwerty", status: true}
  });
  const isDisable = Object.values(formData).every(item => item.status);
  const navigate = useNavigate();
  const {login} = useAuth();

  useEffect(() => {
    const isAuth = Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
    if (isAuth) {
      navigate('/admin', {replace: true});
    }
  }, [navigate]);

  const checkForm = (name: string, value: string, status: boolean) => {
    setFormData(prev => ({...prev, [name]: {value, status}}));
  }

  const saveForm = async () => {
    const result = await login(formData.phone.value, formData.password.value);
    if (result?.status) navigate('/admin', { replace: true });
  }

  return (
      <div className="container">
        <div className="card">
          <h4 className="title">{t("login.title")}</h4>
          <div className="form-group">
            <InputPhone title={t("input.phone.title")} placeholder="+38 (___) ___-__-__" mask="+{38} (000) 000-00-00"
                        value={formData["phone"].value} name="phone" digitsCount={12}
                        onChange={checkForm}/>
            <InputPassword title={t("input.password.title")} value={formData["password"].value} name="password"
                           onChange={checkForm}/>
            <Button title={t("button.login")} style={{marginTop: 20}} disabled={!isDisable} buttonType="secondary"
                    onClick={saveForm}/>
          </div>
        </div>
      </div>
  );
}