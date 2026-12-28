import styled from '@emotion/styled'
import { useState } from 'react'


const Container = styled.div`
    display:flex;
    justify-content:center;
    
    flex-direction:column;
    gap:10px;
    user-select:none;
`

const AuthContainer = styled.div`
    width:100%;
    height:80px;;
    display:flex;
    gap: 10px;
    flex-direction:column;
    user-select:none;
    
`
const Label = styled.div`
    color:#000;
    font-size:15px;
    font-weight:600;
    user-select:none;
`
const InputContainer = styled.div`
    width:100%;
    height:50px;
    display:flex;
    justify-content:space-between;
    position: relative;
    align-items:center;
    gap:5px;
`
const Input = styled.input`
    width:100%;
    height:100%;
    padding: 0 15px 0 15px;
    background-color:#F1F3F6;
    box-sizing:border-box;
    color:#000;
    font-size:15px;
    font-weight:400;
    outline:none;
    border:none;
    border-radius:10px;
    user-select:none;
`
const ShowText = styled.text`
    color:#4B52C9;
    position:absolute;
    background:none;
    right: 20px;
    font-size:14px;
    user-select:none;
    cursor:pointer;
`
// const EmailCheck = styled.div`
//     width:20%;
//     height:85%;
//     font-size:14px;
//     color:#000;
//     border:#adadad solid 2px;
//     border-radius:10px;
//     display:flex;
//     justify-content:center;
//     align-items:center;
//     cursor:pointer;
//     &:hover{
//         background-color:#dfe3ea;
//         color:#000000;
//         border:#dfe3ea solid 2px;
//     }
// `
// const EmailCode = styled.div`
//     width:13%;
//     height:85%;
//     font-size:14px;
//     color:#000;
//     border:#adadad solid 2px;
//     border-radius:10px;
//     display:flex;
//     justify-content:center;
//     align-items:center;
//     &:hover{
//         background-color:#dfe3ea;
//         color:#000000;
//         border:#dfe3ea solid 2px;
//     }
// `
const VerificationButton = styled.div`
    width: 20%;
  height: 85%;
  font-size: 14px;
  color: #000;
  background-color: transparent;
  border: 2px solid #adadad;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  &[data-variant='code'] {
    width: 13%;
  }

  &:hover {
    background-color: #dfe3ea;
    border-color: #dfe3ea;
  }
`
interface authBoxProps{
    label : string;
    placeholder:string;
    type?:'text'|'password' | 'email' |'Emailcode';
    buttontext?:string;
    text?:string;
}
export default function authBox({
    label,
    placeholder,
    type='text',
    buttontext,
    text
    }:authBoxProps){
        
    const [isShowPassword, setIsShowPassword] = useState(false);
    const isPassword = type == 'password'
    return(
        <Container>
        <AuthContainer>
            <Label>{label}</Label>
            <InputContainer>
                <Input placeholder={placeholder} type={type == 'password' && isShowPassword ? 'text':type}/>
                {isPassword && (
                <ShowText type="button" onClick={() => setIsShowPassword((prev) => !prev)}>
                    {isShowPassword ? '숨기기' : '보기'}
                </ShowText>
                )}
                {(type === 'email' || type === 'Emailcode') && (
                <VerificationButton
                    data-variant={type === 'Emailcode' ? 'code' : 'email'}
                >
                    {buttontext}
                </VerificationButton>
                )}
            </InputContainer>
            
        </AuthContainer>
        <p style={{color:"#5A606B", fontSize:"13px"}}>{text}</p>
        </Container>
    )
}