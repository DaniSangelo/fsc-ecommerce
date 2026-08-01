import { useForm } from "react-hook-form";
import CustomButton from "../../components/custom-button/custom-button.component";
import CustomInput from "../../components/custom-input/custom-input.component";
import Header from "../../components/header/header.component";
import { SignUpContainer, SignUpContent, SignUpHeadline, SignUpInputContainer } from "./sign-up.styles";
import { FiLogIn } from "react-icons/fi"
import validator from 'validator'
import InputErrorMessage from "../../components/input-error-message/input-error-message.component";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../config/firebase.config";
import { addDoc, collection } from "firebase/firestore";

const LoginIcon = FiLogIn as React.ComponentType<{ size?: number }>;
interface SignUpForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignUp = () => {
  const { register, formState: { errors }, handleSubmit, watch } = useForm<SignUpForm>({
    mode: "onSubmit",
  })

  const handleSubmitClick = async (data: SignUpForm) => {
    try {
      const userCredentials = await createUserWithEmailAndPassword(auth, data.email, data.password)
      await addDoc(collection(db, 'users'), {
        id: userCredentials.user.uid,
        email: userCredentials.user.email,
        firstName: data.firstName,
        lastName: data.lastName,
      })
    } catch (error) {
      console.log(error)
    }
  }

  const watchPassword = watch('password')

  return (
    <>
      <Header />
      <SignUpContainer>
        <SignUpContent>
          <SignUpHeadline> Crie sua conta</SignUpHeadline>
          <SignUpInputContainer>
            <p>Nome</p>
            <CustomInput hasError={!!errors.firstName} {...register('firstName', { required: true, })} />
            {errors?.firstName?.type === 'required' && <InputErrorMessage> Nome é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Sobrenome</p>
            <CustomInput hasError={!!errors.lastName} {...register('lastName', { required: true, })} />
            {errors?.lastName?.type === 'required' && <InputErrorMessage> Sobrenome é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Email</p>
            <CustomInput hasError={!!errors.email} {...register('email', { required: true, validate: (value) => { return validator.isEmail(value) } })} />
            {errors?.email?.type === 'required' && <InputErrorMessage> E-mail é obrigatório </InputErrorMessage>}
            {errors?.email?.type === 'validate' && <InputErrorMessage> E-mail inválido </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Senha</p>
            <CustomInput hasError={!!errors.password} {...register('password', { required: true, })} type='password' />
            {errors?.password?.type === 'required' && <InputErrorMessage> Senha é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Confirme sua senha</p>
            <CustomInput hasError={!!errors.confirmPassword} {...register('confirmPassword', { required: true, validate: (value) => { return value === watchPassword } })} type='password' />
            {errors?.confirmPassword?.type === 'required' && <InputErrorMessage> Confirmação de senha é obrigatória </InputErrorMessage>}
            {errors?.confirmPassword?.type === 'validate' && <InputErrorMessage> Senhas informadas não são iguais </InputErrorMessage>}
          </SignUpInputContainer>
          <CustomButton
            startIcon={<LoginIcon size={18} />}
            type="submit"
            onClick={() => handleSubmit(handleSubmitClick)()}>
            Criar conta
          </CustomButton>
        </SignUpContent>
      </SignUpContainer>
    </>
  );
}

export default SignUp;