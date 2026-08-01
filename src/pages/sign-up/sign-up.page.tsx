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
  nome: string;
  sobrenome: string;
  email: string;
  senha: string;
  confirmarSenha: string;
}

const SignUp = () => {
  const { register, formState: { errors }, handleSubmit, watch } = useForm<SignUpForm>({
    mode: "onSubmit",
  })

  const handleSubmitClick = async (data: SignUpForm) => {
    try {
      const userCredentials = await createUserWithEmailAndPassword(auth, data.email, data.senha)
      await addDoc(collection(db, 'users'), {
        id: userCredentials.user.uid,
        email: userCredentials.user.email,
        firstName: data.nome,
        lastName: data.sobrenome,
      })
    } catch (error) {
      console.log(error)
    }
  }

  const watchPassword = watch('senha')

  return (
    <>
      <Header />
      <SignUpContainer>
        <SignUpContent>
          <SignUpHeadline> Crie sua conta</SignUpHeadline>
          <SignUpInputContainer>
            <p>Nome</p>
            <CustomInput hasError={!!errors.nome} {...register('nome', { required: true, })} />
            {errors?.nome?.type === 'required' && <InputErrorMessage> Nome é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Sobrenome</p>
            <CustomInput hasError={!!errors.sobrenome} {...register('sobrenome', { required: true, })} />
            {errors?.sobrenome?.type === 'required' && <InputErrorMessage> Sobrenome é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Email</p>
            <CustomInput hasError={!!errors.email} {...register('email', { required: true, validate: (value) => { return validator.isEmail(value) } })} />
            {errors?.email?.type === 'required' && <InputErrorMessage> E-mail é obrigatório </InputErrorMessage>}
            {errors?.email?.type === 'validate' && <InputErrorMessage> E-mail inválido </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Senha</p>
            <CustomInput hasError={!!errors.senha} {...register('senha', { required: true, })} type='password' />
            {errors?.senha?.type === 'required' && <InputErrorMessage> Senha é obrigatório </InputErrorMessage>}
          </SignUpInputContainer>
          <SignUpInputContainer>
            <p>Confirme sua senha</p>
            <CustomInput hasError={!!errors.confirmarSenha} {...register('confirmarSenha', { required: true, validate: (value) => { return value === watchPassword } })} type='password' />
            {errors?.confirmarSenha?.type === 'required' && <InputErrorMessage> Confirmação de senha é obrigatória </InputErrorMessage>}
            {errors?.confirmarSenha?.type === 'validate' && <InputErrorMessage> Senhas informadas não são iguais </InputErrorMessage>}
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