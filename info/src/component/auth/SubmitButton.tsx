import styled from "@emotion/styled"
import { Link } from 'react-router-dom'
const ButtonContainer = styled.div`
    width:100%;
    height:100%;
    user-select:none;
`
const ButtonBox = styled.div`
    width:100%;
    height:50px;
    background-color:#A8DCFF;
    display:flex;
    justify-content:center;
    align-items:center;
    font-size:20px;
    border-radius:10px;
    cursor: pointer;
    user-select:none;
    font-size:15px;
`
const TextContainer = styled.div`
    font-size:13px;
    display:flex;
    justify-content:center;
    gap:5px;
    margin-top:5px;
    color:#5A606B;
    user-select:none;
`
const SignUpText = styled(Link)`
    color:#4B52C9;
    text-decoration:underline;
    cursor: pointer;
`
const BeforeButton = styled.div`
    width:40%;
    height:50px;
    background-color:#FFFFFF;
    color:#16181D;
    border:#CDD1D8 solid 2px;
    display:flex;
    justify-content:center;
    align-items:center;
    font-size:20px;
    border-radius:10px;
    cursor: pointer;
    user-select:none;
    font-size:15px;
`
const ButtonBoxContainer = styled.div`
    display:flex;
    flex-direction:row;
    gap:10px;
`
interface SubmitButtonProps{
    buttontext:string;
    stateText:string;
    signupText:string;
    to : "/login" | "/signup"
    onClick? : ()=>void;
    type?:'step';
    onPrev?:()=>void;
}
export default function SubmitButton({buttontext,stateText,signupText,to,onClick,type,onPrev}:SubmitButtonProps){
    return (
        <ButtonContainer>
            <ButtonBoxContainer>
                {type == 'step' && (
                    <BeforeButton
                    onClick={onPrev}>
                        이전
                    </BeforeButton>
                )}
                <ButtonBox
                onClick={onClick}>
                    {buttontext}
                </ButtonBox>
            </ButtonBoxContainer>
            <TextContainer>
                <p>{stateText}</p>
                <SignUpText
                to = {to} >{signupText}
                </SignUpText>
            </TextContainer>
        </ButtonContainer>
        
    )
}