import styled from "@emotion/styled"
import { useState } from 'react'
import AuthInput from "./AuthInput"
import SubmitButton from "../auth/SubmitButton"
import Check from "../../assets/check.svg"
import banerImg from "../../assets/회원가입 배너.svg"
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
    border:#E6E8EC solid 2px;
    border-right:none;
    border-radius: 30px 0 0 30px;
    overflow:hidden;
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
    position:relative;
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
const EmailErrorText = styled.text`
    font-size:13px;
    color:red;
    position:absolute;
    background:none;
    top:170px;
`
const EmailCodeError = styled.text`
    width:300px;
    font-size:13px;
    color:red;
    position:absolute;
    bottom:100px;
`
const PasswordErrorText = styled.text`
    font-size:13px;
    background:none;
    color:red;
    position:absolute;
    bottom:215px;
`
const PasswordCheckErrorText = styled.text`
    font-size:12px;
    background:none;
    color:red;
    position:absolute;
    bottom:95px;
`
const Error = styled.text`
    font-size:13px;
    background:none;
    color:red;
    position:absolute;
    bottom:95px;
`
const Banerimg = styled.img`
    width:100%;
    height:100%;
    object-fit:cover;
`
const adminSignup = {
    email : '20261106@dsm.hs.kr',
    emailCode : '239421',
    name:'박서진',
    schoolnumber:'1106',
    gisu:'12',
}

export default function SignUpBox() {
    const [step,setStep] = useState(1);
    const [email,setEmail] = useState('');
    const [emailCode, setEmailCode] = useState('');
    const [password,setPassword] = useState('');
    const [passwordError,setPasswordError] = useState('');
    const [passwordCheck, setPasswordCheck] = useState('');
    const [emailError,setEmailError] = useState('');
    const [error,setError] = useState('');
    const [name, setName] = useState('');
    const [schoolNumber,setSchoolNumber] = useState('');
    const [gisu,setGisu] = useState('');
    const [isEmail,setIsEmail] = useState(false);
    const [isEmailCode,setIsEmailCode] = useState(false);
    const [errorField, setErrorField] = useState<'email' | 'password' | 'passwordcheck' | 'emailcode' | 'gisu' | 'schoolnumber' | 'name' | 'both' | null>(null)


    function emailCheck(){
         const schoolEmailpattern = /^[^\s@]+@dsm\.hs\.kr$/i;
        if(!schoolEmailpattern.test(email.trim())){
            setEmailError('이메일 형식을 확인해주세요.')
            setErrorField('email')
        } else if(email.trim() === adminSignup.email){
            setEmailError('');
            setIsEmail(true);
            setErrorField(null)
        } else{
            setEmailError('');
            setIsEmail(false);
            setErrorField(null)
        }
    }
    function step1Check(){
        if(isEmail&&isEmailCode){
            setError('');
            setStep(2);
        }
        
    }
    function emailCodeCheck(){
        if(emailCode!==adminSignup.emailCode){
            setError('인증번호가 일치하지 않습니다.')
            setErrorField('emailcode')
        }
         else if(emailCode===adminSignup.emailCode){
            setError('');
            setIsEmailCode(true);
            setErrorField(null)

        }
    }
    function step2Check(){
        const passwordPattern = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/
        if(!passwordPattern.test(password)){
            setError('');
            setPasswordError('비밀번호는 특수문자, 숫자 포함 8자 이상입니다.');
            setErrorField('password')
        } else if(password !==passwordCheck){
            setPasswordError('');
            setError('비밀번호와 일치하지 않습니다.');
            setErrorField('passwordcheck')
        } else if(password == passwordCheck){
            setError('');
            setPasswordError('');
            setStep(3);
            setErrorField(null)
        }else{
            setError('');
            setPasswordError('');
            setErrorField(null)
        }
    }
    function step3Check(){
        if(!name.trim()||!schoolNumber.trim()||!gisu.trim()){
            setError('모든 정보를 입력해주세요')
            setErrorField('both')
            
        } else{
            setError('');
            setStep(4);
            setErrorField(null)
        }
    }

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
    return( // --------------------------------------------------------------------베너이미지
        <LogInContainer>
            <BanerBox> 
                <Banerimg src={banerImg}/>
            </BanerBox>
            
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
                            buttontext = '인증요청'
                            value={email}
                            onChange={(e)=>setEmail(e.currentTarget.value)}
                            onButtonClick={emailCheck}
                            isValid={errorField === 'email' || errorField === 'both'}/>
                            {emailError && (
                                <EmailErrorText>{emailError}</EmailErrorText>
                            )}
                            <AuthInput
                            label = "인증번호"
                            placeholder = "인증번호를 입력하세요."
                            type='Emailcode'
                            buttontext = '확인'
                            text="인증 요청을 보내면 인증문자를 전송합니다."
                            value={emailCode}
                            onChange={(e)=>{
                                const next = e.currentTarget.value
                                if(/^[0-9]{0,6}$/.test(next)){
                                    setEmailCode(next)
                                    setIsEmailCode(false)
                                }
                            }}
                            onButtonClick={emailCodeCheck}
                            isValid={errorField === 'emailcode' || errorField === 'both'}/>
                            {error && (
                                <EmailCodeError>{error}</EmailCodeError>
                            )}
                            <SubmitButton
                            buttontext="다음"
                            stateText="이미 회원이신가요?"
                            signupText="로그인"
                            to='/login'
                            onClick={step1Check}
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
                            value={password}
                            onChange={(e)=>setPassword(e.currentTarget.value)}
                            isValid={errorField === 'password' ||  errorField==='both'}
                            />
                            {passwordError && (
                                <PasswordErrorText>{passwordError}</PasswordErrorText>
                            )}
                            <AuthInput
                            label = "비밀번호 확인"
                            placeholder = "비밀번호를 한번 더 입력하세요."
                            type='password'
                            value={passwordCheck}
                            onChange={(e)=>setPasswordCheck(e.currentTarget.value)}
                            isValid={errorField==='passwordcheck' || errorField === 'both'}/>
                            {error&&(
                                <PasswordCheckErrorText>{error}</PasswordCheckErrorText>
                            )}
                            <SubmitButton
                            buttontext="다음"
                            stateText="이미 회원이신가요?"
                            signupText="로그인"
                            to='/login'
                            type='step'
                            onClick={step2Check}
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
                            value={name}
                            onChange={(e)=>setName(e.currentTarget.value)}
                            isValid={errorField==='both'}
                            />
                            <NumberContainer>
                                <AuthInput
                                label = "학번"
                                placeholder = "학번 4자리를 입력하세요. "
                                type = 'text'
                                value={schoolNumber}
                                onChange={(e)=>{
                                    const next = e.currentTarget.value
                                    if(/^(?:[1-3](?:[1-4](?:0[1-9]?|1[0-6]?)?)?)?$/.test(next)){
                                        setSchoolNumber(next)
                                    }
                                }}
                                isValid={errorField==='both'}
                                />
                                <AuthInput
                                label = "기수"
                                placeholder = "기수를 입력하세요"
                                type = 'text'
                                value={gisu}
                                onChange={(e)=>{
                                    const next = e.currentTarget.value
                                    if(/^(?:[1-9]|1[0-2])?$/.test(next)){
                                        setGisu(next)
                                    }
                                }}
                                isValid={errorField==='both'}
                                />
                                <Error>{error}</Error>
                            </NumberContainer>
                            <SubmitButton
                            buttontext={step===3 ? "가입하기" : "다음"}
                            stateText="이미 회원이신가요?"
                            signupText="로그인"
                            to='/login'
                            type='step'
                            onClick={step3Check}
                            onPrev={()=>setStep((prev)=>Math.max(prev-1,1))}
                            />
                        </StepContainer>
                    )}
                </SchoolEmailVerification>
                
            </LogInInputBox>
            
        </LogInContainer>
    )
    
}