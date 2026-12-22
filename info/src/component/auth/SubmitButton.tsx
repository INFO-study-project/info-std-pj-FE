import styled from "@emotion/styled"
import { Link } from 'react-router-dom'
const ButtonContainer = styled.div`
    width:100%;
    height:100%;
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
interface SubmitButtonProps{
    buttontext:string;
    stateText:string;
    signupText:string;
    to : "/login" | "/signup"
}
export default function SubmitButton({buttontext,stateText,signupText,to}:SubmitButtonProps){
    return (
        <ButtonContainer>
            <ButtonBox>
                {buttontext}
            </ButtonBox>
            <TextContainer>
                <p>{stateText}</p>
                <SignUpText
                to = {to} >{signupText}
                </SignUpText>
            </TextContainer>
        </ButtonContainer>
        
    )
}