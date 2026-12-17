import styled from "@emotion/styled"
import { useState } from "react"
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
const SignUpText = styled.text`
    color:#4B52C9;
    text-decoration:underline;
    cursor: pointer;
`
interface SubmitButtonProps{
    buttontext:string;
}
export default function SubmitButton({buttontext}:SubmitButtonProps){
    return (
        <ButtonContainer>
            <ButtonBox>
                {buttontext}
            </ButtonBox>
            <TextContainer>
                <p>아직 계정이 없나요?</p>
                <SignUpText>회원가입</SignUpText>
            </TextContainer>
        </ButtonContainer>
        
    )
}