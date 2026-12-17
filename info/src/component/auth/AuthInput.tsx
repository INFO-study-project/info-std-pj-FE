import styled from '@emotion/styled'
import { useState } from 'react'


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

interface authBoxProps{
    label : string;
    placeholder:string;
    type?:'text'|'email'|'password';
}
export default function authBox({label,placeholder,type='text'}:authBoxProps){
    const [isShowPassword, setIsShowPassword] = useState(false);
    const isPassword = type == 'password'
    return(
        <AuthContainer>
            <Label>{label}</Label>
            <InputContainer>
                <Input placeholder={placeholder} type={type == 'password' && isShowPassword ? 'text':'password'}/>
                {isPassword && (
                <ShowText type="button" onClick={() => setIsShowPassword((prev) => !prev)}>
                    {isShowPassword ? '숨기기' : '보기'}
                </ShowText>
                )}
            </InputContainer>
            
        </AuthContainer>
    )
}