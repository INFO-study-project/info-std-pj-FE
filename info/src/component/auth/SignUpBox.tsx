import styled from "@emotion/styled"
import { useState } from 'react'
import AuthInput from "./AuthInput"
import SubmitButton from "./SubmitButton"

const LogInContainer = styled.div`
    width:950px;
    height:550px;
    background-color:#fff;
    border-radius:30px;
    display:flex;
    flex-direction:row;
    user-select:none;
`
const BanerBox = styled.div`
    width:35%;
    height:100%;
    background-color:#A8DCFF;
    border:#A8DCFF solid 2px;
    border-right:none;
    border-radius: 30px 0 0 30px;
    padding: 48px;
    box-sizing: border-box;
`
const LogInInputBox = styled.div`
    width:65%;
    height:100%;
    background-color:#fff;
    border:#E6E8EC solid 2px;
    border-left:none;
    border-radius: 0 30px 30px 0;
    padding: 40px;
    box-sizing: border-box;
    display:flex;
    gap:30px;
    flex-direction:column;
`
const SwapBox= styled.div`
    display:flex;
    flex-direction:row;
    gap:5px;
`
const Stepdot1 = styled.div`
    width:25px;
    height:8px;
    background-color:#4B52C9;
    border-radius:10px;
`
const Stepdot2 = styled.div`
    width:8px;
    height:8px;
    background-color:#CDD1D8;
    border-radius:10px;
    
`
const Stepdot3 = styled.div`
    width:8px;
    height:8px;
    background-color:#CDD1D8;
    border-radius:10px;
    
`
const SchoolEmailVerification = styled.div`
    
`
const Step1Container = styled.div`
    display:flex;
    flex-direction:column;
    gap:30px;
`
const EmailContainer= styled.div`
    
`
const EmailCode = styled.div`
    
`
const EmailInputBox = styled.div`
    
`
export default function SignUpBox() {
    const [step,setStep] = useState(1);
    return(
        <LogInContainer>
            <BanerBox></BanerBox>
            <LogInInputBox>
                <SwapBox>
                    <Stepdot1/>
                    <Stepdot2/>
                    <Stepdot3/>
                </SwapBox>
                <SchoolEmailVerification>
                    {step==1 && ( // ---------------------------- step 1
                        <Step1Container>
                            <section style={{display:"flex",flexDirection:"column",gap:"8px"}}>
                                <h2>학교 이메일 인증</h2>
                                <p style={{color:"#5A606B"}}>@dsm.hs.kr 학교 이메일로만 가입할 수 있어요.</p>
                            </section>
                            <AuthInput
                            label = "학교 이메일"
                            placeholder = "학교 이메일을 입력해주세요."
                            type = 'email'
                            buttontext = '인증요청'/>
                            <AuthInput
                            label = "인증번호"
                            placeholder = "인증번호를 입력해주세요."
                            type='Emailcode'
                            buttontext = '확인'
                            text="인증 요청을 보내면 인증문자를 전송합니다."/>
                        </Step1Container>
                        
                    )}
                </SchoolEmailVerification>
                <SubmitButton
            buttontext="다음"
            stateText="이미 회원이신가요?"
            signupText="로그인"
            to='/login'
            />
            </LogInInputBox>
            
        </LogInContainer>
    )
}