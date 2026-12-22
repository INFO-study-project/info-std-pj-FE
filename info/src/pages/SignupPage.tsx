import styled from '@emotion/styled'
import SignUpBox from "../component/auth/SignUpBox"

const SignUpPageContainer = styled.div`
    width:100%;
    height:100vh;
    background-color:#F7F8FA;
    display:flex;
    justify-content:center;
    align-items:center;

`
export default function SignupPage(){
    return(
        <SignUpPageContainer>
            <SignUpBox/>
        </SignUpPageContainer>
        
    )
}