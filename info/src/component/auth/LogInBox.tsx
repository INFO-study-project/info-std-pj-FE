import styled from '@emotion/styled'
import { useState } from 'react'
import AuthInput from "./AuthInput"
import CheckPicture from "../../assets/check.svg"
import SubmitButtonDiv from "./SubmitButton"

const LoginContainer = styled.div`
    background-color:#fff;
    width:340px;
    height:400px;
    padding:40px 30px 70px 30px;
    border: solid 2px #E6E8EC;
    border-radius:20px;
    overflow:hidden;
    display:flex;
    flex-direction:column;
    gap: 30px;
    user-select:none;
`
const LoginTextContainer = styled.div`
    display:flex;
    flex-direction:column;
    gap: 10px;
`
const LoginStateSame = styled.div`
    width: 100%;
    height:35px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    `
const LoginStateContainer = styled.div`
    display:flex;
    flex-direction: row;
    gap: 5px;
    align-items:center;
`
const CheckBox = styled.div`
    width:18px;
    height:18px;
    cursor: pointer;
`
const OnCheckBox = styled.div`
    width:100%;
    height:100%;
    border:1px solid #757575;
    border-radius:5px;
    box-sizing:border-box;
`
const NoOnCheckBOx = styled.div`
    width:100%;
    height:100%;
    background-color:#A8DCFF;
    border:1px solid #A8DCFF;
    border-radius:5px;
    box-sizing:border-box;
    display:flex;
    justify-content:center;
    align-items:center;
`
const InputContainer = styled.div`
    display:flex;
    flex-direction:column;
`
const CheckImg = styled.img`
    background:none;
    margin-top:1px;
`

export function handleEmailCheck(){
    const EmailPattern = /^[^\s@]+@dsm\.hs\.kr$/;
    const [email, setEmail] = useState('');
    const isValid = EmailPattern.test(email.trim())

}
export default function LogInBox(){
    const [isOnCheck, setIsOnCheck] = useState(true);
    return(
        <LoginContainer>
            <LoginTextContainer>
                <p style={{fontSize:"23px", fontWeight:"800", userSelect:"none"}}>로그인</p>
                <p style={{color:'#5A606B',userSelect:"none"}}>학교 이메일과 비밀번호로 로그인해 주세요</p>
            </LoginTextContainer>
            <AuthInput
            label = "이메일"
            placeholder = "학교 이메일을 입력하세요"
            type = 'text'
            buttontext=''/>
            <InputContainer>
                <AuthInput
                label = "비밀번호"
                placeholder = "비밀번호를 입력하세요"
                type="password"
                buttontext=''/>
                <LoginStateSame>
                    <LoginStateContainer>
                        <CheckBox onClick={()=>setIsOnCheck((prev)=>!prev)}>
                            {isOnCheck? <OnCheckBox/> : <NoOnCheckBOx><CheckImg src={CheckPicture}/></NoOnCheckBOx>}
                        </CheckBox>
                        <p style={{fontSize:"13px",color:"#3A3F48", userSelect:"none"}}>로그인 상태 유지</p>
                    </LoginStateContainer>
                </LoginStateSame>
            </InputContainer>
            <SubmitButtonDiv 
            buttontext="로그인"
            stateText="아직 회원이 아니신가요?"
            signupText="회원가입"
            to = '/signup'
            />
        </LoginContainer>
    )
}