import styled from "@emotion/styled"
import { useState } from 'react'
import AuthInput from "./AuthInput"
import SubmitButton from "./SubmitButton"
import Check from "../../assets/check.svg"
import {Link} from 'react-router-dom'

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
    align-items:center;

`
const Stepdot = styled.div`
    margin-left:10px;
    width:8px;
    height:8px;
    border-radius:10px;
    background-color:#cdd1d8;

    &[data-active='true']{
        width:20px;
        height:8px;
        background-color:#4b52c9;
    }
    &[data-complete='true']{
        background-color:#4b52c9
    }
`
const SchoolEmailVerification = styled.div`
    
`
const StepContainer = styled.div`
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
const SwapContainer= styled.div`
    display:flex;
    gap:10px;
    flex-direction:column;
`
const NumberContainer = styled.div`
    display:grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
`
const Step4Container = styled.div`
    width:100%;
    height:100%;
    display:flex;
    justify-content:center;
    align-items:center;
    flex-direction:column;
    gap:20px;
    user-select:none;
`
const One = styled.div`
    width:80px;
    height:80px;
    background-color:#A8DCFF;
    
    border-radius:100px;
    display:flex;
    justify-content:center;
    align-items:center;

`
const GoLoginButton = styled(Link)`
    width: 150px;
    height:50px;
    background-color:#A8DCFF;
    border-radius:10px;
    display:flex;
    justify-content:center;
    align-items:center;
    user-select:none;
    cursor: pointer;
    color:inherit;
    text-decoration:none;
`
export default function SignUpBox() {
    const [step,setStep] = useState(1);
    const [password, setPassword] = useState("");
    const [passwordCheck, setPasswordCheck] = useState("");
    if(step===4){
        return(
            
            <Step4Container>
                <One>
                    <img src={Check}
                    style={{width:"60px", height:"60px",background:"none",marginTop:"10px"}}/>
                </One>
                <h2>가입이 완료됐어요</h2>
                <GoLoginButton to="/login">
                    <p
                    style={{background:"none",fontSize:"18px"}}>로그인하러 가기</p>
                </GoLoginButton>
            </Step4Container>
        )
    }
    return(
        <LogInContainer>
            <BanerBox></BanerBox>
            
            <LogInInputBox>
                <SwapContainer>
                    <SwapBox>
                        
                        <Stepdot data-active={step===1} data-complete={step > 1}/>
                        <Stepdot data-active={step===2} data-complete={step > 2}/>
                        <Stepdot data-active={step===3} data-complete={step > 3}/>
                        <p style={{marginLeft:"10px"}}>{step}/3</p>
                    </SwapBox>
                </SwapContainer>
                <SchoolEmailVerification>
                    {step==1 && ( // ---------------------------- step 1
                        <StepContainer>
                            <section style={{display:"flex",flexDirection:"column",gap:"8px"}}>
                                <h2>학교 이메일 인증</h2>
                                <p style={{color:"#5A606B"}}>@dsm.hs.kr 학교 이메일로만 가입할 수 있습니다.</p>
                            </section>
                            <AuthInput
                            label = "학교 이메일"
                            placeholder = "학교 이메일을 입력하세요."
                            type = 'email'
                            buttontext = '인증요청'/>
                            <AuthInput
                            label = "인증번호"
                            placeholder = "인증번호를 입력하세요."
                            type='Emailcode'
                            buttontext = '확인'
                            text="인증 요청을 보내면 인증문자를 전송합니다."/>
                            <SubmitButton
                            buttontext="다음"
                            stateText="이미 회원이신가요?"
                            signupText="로그인"
                            to='/login'
                            onClick={()=>setStep((prev)=>Math.min(prev+1,4))}
                            />
                        </StepContainer>
                        
                    )}
                    {step==2&&(
                        <StepContainer>
                            <section style={{display:"flex",flexDirection:"column",gap:"8px"}}>
                                <h2>비밀번호 설정</h2>
                                <p style={{color:"#5A606B"}}>로그인할 때 사용할 비밀번호를 입력하세요.</p>
                            </section>
                            <AuthInput
                            label = "비밀번호"
                            placeholder = "사용할 비밀번호를 입력하세요."
                            type = 'password'
                            />
                            <AuthInput
                            label = "비밀번호 확인"
                            placeholder = "비밀번호를 한번 더 입력하세요."
                            type='password'/>
                            <SubmitButton
                            buttontext="다음"
                            stateText="이미 회원이신가요?"
                            signupText="로그인"
                            to='/login'
                            type='step'
                            onClick={()=>setStep((prev)=>Math.min(prev+1,4))}
                            onPrev={()=>setStep((prev)=>Math.max(prev-1,1))}
                            />
                        </StepContainer>
                    )}
                    {step==3&&(
                        <StepContainer>
                            <section style={{display:"flex",flexDirection:"column",gap:"8px"}}>
                                <h2>내 정보 입력</h2>
                                <p style={{color:"#5A606B"}}>프로필에 보이는 정보입니다. 나중에 마이페이지에서 수정할 수 있습니다.</p>
                            </section>
                            <AuthInput
                            label = "이름"
                            placeholder = "이름을 입력하세요."
                            type = 'text'
                            />
                            <NumberContainer>
                                <AuthInput
                                label = "학번"
                                placeholder = "학번 4자리를 입력하세요. "
                                type = 'text'
                                />
                                <AuthInput
                                label = "기수"
                                placeholder = "기수를 입력하세요"
                                type = 'text'
                                />
                            </NumberContainer>
                            <SubmitButton
                            buttontext={step===3 ? "가입하기" : "다음"}
                            stateText="이미 회원이신가요?"
                            signupText="로그인"
                            to='/login'
                            type='step'
                            onClick={()=>setStep((prev)=>Math.min(prev+1,4))}
                            onPrev={()=>setStep((prev)=>Math.max(prev-1,1))}
                            />
                        </StepContainer>
                    )}
                </SchoolEmailVerification>
                
            </LogInInputBox>
            
        </LogInContainer>
    )
}